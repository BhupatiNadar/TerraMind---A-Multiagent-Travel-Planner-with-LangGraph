
import SignupForm from "@/components/auth/SignupForm";
import LoginVisual from "@/components/auth/LoginVisual";

export default function RegisterPage() {
  return (
    <main className="h-dvh w-full overflow-hidden bg-white">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">

        {/* Travel Visual */}
        <section className="relative hidden h-full min-h-0 md:block">
          <LoginVisual />
        </section>

        {/* Signup Form */}
        <section className="flex h-full min-h-0 items-center justify-center overflow-hidden px-4 sm:px-8 lg:px-12">
          <SignupForm />
        </section>

      </div>
    </main>
  );
}

