"use client";

import { useRouter } from "next/navigation";
import MPINInput from "@/comp/auth/MPINInput";
import { login } from "@/services/loginservice";

export default function LoginPage() {

    const router = useRouter();

    // 👇 ADD IT HERE
    async function handleLogin(mpin: string): Promise<boolean> {

        try {

            const result = await login(mpin);

            if (!result.success) {

                alert("Invalid MPIN");

                return false;

            }

            localStorage.setItem(
                "customerId",
                result.customerId.toString()
            );

            localStorage.setItem(
                "customerName",
                result.name
            );

            router.push("/overview");

            return true;

        }

        catch (error) {

            console.error(error);

            alert("Unable to login.");

            return false;

        }

    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-[#070d1d] px-4">

            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#0b1529] p-8 shadow-2xl">

                <div className="mb-8 text-center">

                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold">

                        SBI

                    </div>

                    <h1 className="text-3xl font-bold text-white">

                        SARA

                    </h1>

                    <p className="mt-2 text-slate-400">

                        SBI AI Recommendation Assistant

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