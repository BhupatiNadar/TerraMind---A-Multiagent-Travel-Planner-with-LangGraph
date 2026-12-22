
import SignupForm from "@/components/auth/SignupForm";
import LoginVisual from "@/components/auth/LoginVisual";

export default function RegisterPage() {
  return (
    <main className="h-screen overflow-hidden bg-white">
      <div className="grid h-full grid-cols-1 md:grid-cols-2">

        {/* Travel Visual */}
        <section className="relative hidden h-full md:block">
          <LoginVisual />
        </section>

        {/* Signup Form */}
        <section className="flex h-full items-center justify-center overflow-hidden px-4 py-2 sm:px-8 lg:px-12">
          <SignupForm />
        </section>

      </div>
    </main>
  );
}
