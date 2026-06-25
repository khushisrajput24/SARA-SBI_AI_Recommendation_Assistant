"use client";

import { useRouter } from "next/navigation";
import MPINInput from "@/comp/auth/MPINInput";

export default function LoginPage() {
  const router = useRouter();

  function handleLogin() {
    // Temporary navigation
    // Later this will verify the MPIN/API before redirecting.
    router.push("/overview-event");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070d1d] px-4">

      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#0b1529] p-8 shadow-2xl">

        <div className="mb-8 text-center">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold">
            SBI
          </div>

          <h1 className="text-3xl font-bold text-white">
            SBI Smart Advisor
          </h1>

          <p className="mt-2 text-slate-400">
            AI Powered Financial Guidance
          </p>

        </div>

        <MPINInput onComplete={handleLogin} />

        <p className="mt-8 text-center text-sm text-slate-500">
          Enter your 6-digit SBI MPIN
        </p>

      </div>

    </div>
  );
}