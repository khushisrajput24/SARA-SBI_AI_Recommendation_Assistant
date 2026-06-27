"use client";

import { ChatMessage } from "@/lib/advisorTypes";

interface Props {

    message: ChatMessage;

}

export default function message({

    message

}: Props) {

    const isUser = message.role === "user";

    return (

        <div

            className={`mb-5 flex ${

                isUser

                    ? "justify-end"

                    : "justify-start"

            }`}

        >

            <div

                className={`max-w-[75%] rounded-3xl px-5 py-4 shadow-sm ${

                    isUser

                        ? "bg-[#0C4DA2] text-white"

                        : "border border-slate-200 bg-white text-slate-800"

                }`}

            >

                <p className="whitespace-pre-wrap text-[15px] leading-7">

                    {message.message}

                </p>

                <p

                    className={`mt-3 text-xs ${

                        isUser

                            ? "text-blue-100"

                            : "text-slate-400"

                    }`}

                >

                    {new Date(

                        message.timestamp

                    ).toLocaleTimeString([], {

                        hour: "2-digit",

                        minute: "2-digit"

                    })}

                </p>

            </div>

        </div>

    );

}