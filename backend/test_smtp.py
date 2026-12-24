
import socket
import smtplib
import ssl

from backend.core.config import settings


class IPv4SMTP(smtplib.SMTP):
    """Connect using IPv4 while preserving the Gmail hostname."""

    def _get_socket(self, host, port, timeout):
        ip_address = socket.gethostbyname(host)
        print(f"Connecting to Gmail IPv4: {ip_address}")

        return socket.create_connection(
            (ip_address, port),
            timeout=timeout,
        )


def test_smtp():
    print("Testing Gmail SMTP using explicit LOGIN authentication...")

    if not settings.SMTP_USERNAME or not settings.SMTP_PASSWORD:
        print("ERROR: SMTP credentials are missing.")
        return

    try:
        with IPv4SMTP(
            settings.SMTP_HOST,
            587,
            timeout=20,
        ) as server:

            server.set_debuglevel(0)

            print("Connected to Gmail.")

            server.ehlo()

            print("Starting TLS...")

            server.starttls(context=ssl.create_default_context())

            print("TLS connection successful.")

            server.ehlo()

            print("Forcing LOGIN authentication...")

            # Set credentials for smtplib's LOGIN authentication handler.
            server.user = settings.SMTP_USERNAME
            server.password = settings.SMTP_PASSWORD

            response = server.auth(
                "LOGIN",
                server.auth_login,
                initial_response_ok=False,
            )

            print("Authentication response:", response)

            if response[0] == 235:
                print("SUCCESS: Gmail SMTP authentication successful!")
            else:
                print("Authentication failed.")

    except smtplib.SMTPAuthenticationError as exc:
        print("GMAIL AUTHENTICATION FAILED")
        print("SMTP status:", exc.smtp_code)
        print("SMTP response:", exc.smtp_error)

    except smtplib.SMTPServerDisconnected as exc:
        print("GMAIL DISCONNECTED DURING AUTHENTICATION")
        print("Error:", exc)

    except Exception as exc:
        print("SMTP ERROR:", type(exc).__name__, str(exc))


if __name__ == "__main__":
    test_smtp()
