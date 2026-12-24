import smtplib
import ssl

from email.message import EmailMessage

from backend.core.config import settings


def send_email(
    to_email: str,
    subject: str,
    body: str,
    html_body: str | None = None,
) -> None:
    """
    Send an email using Gmail SMTP.

    Args:
        to_email: Recipient email address.
        subject: Email subject.
        body: Plain-text email content.
        html_body: Optional HTML email content.
    """

    message = EmailMessage()

    message["From"] = settings.SMTP_FROM_EMAIL
    message["To"] = to_email
    message["Subject"] = subject

    # Plain-text fallback
    message.set_content(body)

    # Optional HTML version
    if html_body is not None:
        message.add_alternative(
            html_body,
            subtype="html",
        )

    try:
        with smtplib.SMTP(
            settings.SMTP_HOST,
            settings.SMTP_PORT,
            timeout=settings.SMTP_TIMEOUT_SECONDS,
        ) as server:

            server.ehlo()

            server.starttls(
                context=ssl.create_default_context()
            )

            server.ehlo()

            server.login(
                settings.SMTP_USERNAME,
                settings.SMTP_PASSWORD,
            )

            server.send_message(message)

    except (smtplib.SMTPException, OSError) as exc:
        raise RuntimeError(
            "Unable to send email. Check your Gmail SMTP configuration."
        ) from exc