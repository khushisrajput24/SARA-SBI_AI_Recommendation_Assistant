"use client";

import { useState } from "react";

interface Props {
  onComplete: (pin: string) => void;
}

export default function MPINInput({
  onComplete,
}: Props) {
  const [pin, setPin] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length <= 6) {
      setPin(value);

      if (value.length === 6) {
        onComplete(value);
      }
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-sm text-slate-400">
        Enter 6-digit MPIN
      </label>

      <input
        type="password"
        value={pin}
        onChange={handleChange}
        maxLength={6}
        placeholder="******"
        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-center tracking-[0.8em] text-white"
      />
    </div>
  );
}