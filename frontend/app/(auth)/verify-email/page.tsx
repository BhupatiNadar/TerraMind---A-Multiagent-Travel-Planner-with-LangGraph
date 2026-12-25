
import { Suspense } from "react";
import VerifyEmailClient from "@/components/auth/VerifyEmailClient";

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F7F3] px-4 py-8">
      <Suspense
        fallback={
          <div className="text-sm text-gray-500">
            Loading verification page...
          </div>
        }
      >
        <VerifyEmailClient />
      </Suspense>
    </main>
  );
}
