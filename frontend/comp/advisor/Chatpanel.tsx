"use client";

import {

    useEffect,

    useRef,

    useState

} from "react";

import {

    Send,

    Sparkles,

    Trash2

} from "lucide-react";

import {

    useAdvisorStore

} from "@/store/advisorStore";

import {

    sendMessage,

    getChatHistory

} from "@/services/advisorService";

import Message from "./message";
import { ChatMessage } from "@/lib/advisorTypes";
import message from "./message";

const QUICK_QUESTIONS = [

    "Why was this product recommended?",

    "Can I improve my loan eligibility?",

    "Calculate my EMI",

    "Suggest another SBI product",

    "Explain my financial score",

    "How can I increase my savings?"

];

export default function Chatpanel() {

    const {

        context,

        messages,

        addMessage,

        loading,
        clearMessages,

        setLoading

    } = useAdvisorStore();

    const [input, setInput] = useState("");

    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth"

        });

    }, [messages]);
    useEffect(() => {

    async function loadHistory() {

        if (!context) return;

        try {

            const response = await getChatHistory(

);

clearMessages();

response.messages.forEach((m: ChatMessage) => {

    addMessage({

        id: crypto.randomUUID(),

        role: m.role,

        message: m.message,

        timestamp: new Date().toISOString()

    });

});

        }

        catch {}

    }

    loadHistory();

}, [context]);

    async function handleSend(text?: string) {

        const message = (text ?? input).trim();

        if (!message || !context) return;

        addMessage({

            id: crypto.randomUUID(),

            role: "user",

            message,

            timestamp: new Date().toISOString()

        });

        setInput("");

        try {

            setLoading(true);

            const response = await sendMessage(
                message

            );

            addMessage({

                id: crypto.randomUUID(),

                role: "assistant",

                message: response.reply,

                timestamp: new Date().toISOString()

            });

        }

        catch {

            addMessage({

                id: crypto.randomUUID(),

                role: "assistant",

                message:

                    "Sorry, I'm unable to answer right now.",

                timestamp: new Date().toISOString()

            });

        }

        finally {

            setLoading(false);

        }

    }

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow">

            {/* Header */}

            {/* Header */}

<div className="border-b p-6">

    <div className="flex items-center justify-between">

        <div>

            <h2 className="text-2xl font-bold">

                Financial Advisor

            </h2>

            <p className="mt-1 text-slate-500">

                Powered by SBI FutureWise AI

            </p>

        </div>

        <button

            onClick={clearMessages}

            className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100"

        >

            <Trash2 size={18}/>

        </button>

    </div>

</div>
{/* Welcome */}

{

messages.length===0 && (

<div className="border-b bg-gradient-to-r from-[#0C4DA2] to-[#1697E8] p-8 text-white">

<div className="flex items-center gap-4">

<Sparkles size={34}/>

<div>

<h2 className="text-2xl font-bold">

Welcome,

{context?.customerName ?? "Customer"}

👋

</h2>

<p className="mt-2 max-w-2xl text-blue-100">

I'm your AI Financial Advisor.

I can explain recommendations,

calculate EMIs,

compare SBI products,

help improve eligibility,

and answer questions about your financial future.

</p>

</div>

</div>

</div>

)

}

            {/* Messages */}

            <div className="h-[520px] overflow-y-auto p-6">

                {

                    messages.length === 0 && (

                        <div className="mb-8">

<h3 className="mb-5 text-lg font-semibold">

Suggested Questions

</h3>

<div className="grid gap-4 md:grid-cols-2">

{

QUICK_QUESTIONS.map(

(question)=>(

<button

key={question}

onClick={()=>handleSend(question)}

className="rounded-2xl border border-blue-200 bg-blue-50 p-5 text-left transition hover:bg-[#0C4DA2] hover:text-white"

>

{question}

</button>

)

)

}

</div>

</div>

                    )

                }

                {

                    messages.map(message => (

                        <Message

                            key={message.id}

                            message={message}

                        />

                    ))

                }

                {

                    loading && (

                        <div className="mt-4 flex">

                            <div className="rounded-2xl bg-slate-100 px-5 py-3">

                                <div className="flex gap-2">

<div className="h-2 w-2 animate-bounce rounded-full bg-blue-500"/>

<div className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:150ms]"/>

<div className="h-2 w-2 animate-bounce rounded-full bg-blue-500 [animation-delay:300ms]"/>

</div>
<span className="text-sm text-slate-500">

            AI is thinking...

        </span>

                            </div>

                        </div>

                    )

                }

                <div

ref={bottomRef}

className="h-5"

/>

            </div>

            {/* Input */}

            <div className="border-t bg-white p-6">

<div className="flex gap-4">

<input

value={input}

onChange={(e)=>setInput(e.target.value)}

onKeyDown={(e)=>{

if(e.key==="Enter"){

handleSend();

}

}}

placeholder="Ask me about your loans, EMI, investments, insurance or recommendations..."

className="flex-1 rounded-2xl border border-slate-300 px-6 py-4 outline-none transition focus:border-[#0C4DA2]"

/>
<button

disabled={loading}

onClick={()=>handleSend()}

className="rounded-2xl bg-[#0C4DA2] px-7 text-white disabled:cursor-not-allowed disabled:opacity-60 transition hover:bg-[#083A79]"
>

<Send size={22}/>

</button>

</div>

</div>
        </div>

    );

}
