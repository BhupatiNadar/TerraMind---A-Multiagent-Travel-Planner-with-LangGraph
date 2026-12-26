
import LoginForm from "@/components/auth/LoginForm";
import LoginVisual from "@/components/auth/LoginVisual";

export const instant = false;

export default function LoginPage() {
  return (
    <main className="h-screen overflow-hidden bg-white">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">

        {/* Travel Visual */}
        <section className="relative hidden h-full md:block">
          <LoginVisual />
        </section>

        {/* Login Form */}
        <section className="flex h-full items-center justify-center overflow-y-auto px-4 py-4 sm:px-8 lg:px-12">
          <LoginForm />
        </section>

      </div>
    </main>
  );
}

