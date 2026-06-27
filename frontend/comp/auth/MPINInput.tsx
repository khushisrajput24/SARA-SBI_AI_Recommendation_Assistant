"use client";

import { useState } from "react";

interface Props {
    onComplete: (pin: string) => Promise<boolean>;
}

export default function MPINInput({
    onComplete,
}: Props) {

    const [pin, setPin] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleChange(
        e: React.ChangeEvent<HTMLInputElement>
    ) {

        const value = e.target.value.replace(/\D/g, "");

        if (value.length > 6) return;

        setPin(value);

        if (value.length === 6) {

            setLoading(true);

            try {

                const success = await onComplete(value);

                if (!success) {

                    setPin("");

                }

            }

            finally {

                setLoading(false);

            }

        }

    }

    return (

        <div className="space-y-3">

            <label className="block text-sm font-medium text-slate-400">

                Enter 6-digit MPIN

            </label>

            <input

                type="password"

                inputMode="numeric"

                autoComplete="off"

                maxLength={6}

                value={pin}

                disabled={loading}

                onChange={handleChange}

                placeholder="••••••"

                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-4 text-center text-2xl tracking-[0.7em] text-white outline-none transition focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"

            />

            {loading && (

                <p className="text-center text-sm text-blue-400">

                    Verifying MPIN...

                </p>

            )}

        </div>

    );

}