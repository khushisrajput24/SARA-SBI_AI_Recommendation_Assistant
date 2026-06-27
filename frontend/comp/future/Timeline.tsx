"use client";

import {

    Calendar,

    TriangleAlert,

    Sparkles

} from "lucide-react";

import { TimelineEvent } from "@/lib/types";

interface Props{

    events:TimelineEvent[];

}

export default function Timeline({

    events

}:Props){

    return(

<div className="rounded-3xl border border-slate-200 bg-white p-8 shadow">

<div className="mb-8 flex items-center justify-between">

<div>

<h2 className="text-2xl font-bold">

AI Timeline

</h2>

<p className="mt-2 text-slate-500">

Important financial milestones predicted by FutureWise AI.

</p>

</div>

<div className="rounded-xl bg-[#0C4DA2] px-5 py-2 text-white">

{events.length} Events

</div>

</div>

<div className="relative">

<div className="absolute left-6 top-0 h-full w-[2px] bg-slate-200"/>

<div className="space-y-8">

{

events.map((event)=>(

<TimelineCard

key={event.id}

event={event}

/>

))

}

</div>

</div>

</div>

);

}
function TimelineCard({

event

}:{

event:TimelineEvent;

}){

const styles={

event:{

icon:<Calendar size={18}/>,

bg:"bg-blue-100",

text:"text-[#0C4DA2]"

},

risk:{

icon:<TriangleAlert size={18}/>,

bg:"bg-red-100",

text:"text-red-600"

},

opportunity:{

icon:<Sparkles size={18}/>,

bg:"bg-green-100",

text:"text-green-600"

}

};

const current=

styles[event.type];

return(

<div className="relative ml-2 flex gap-6">

<div

className={`z-10 flex h-12 w-12 items-center justify-center rounded-full ${current.bg} ${current.text}`}

>

{current.icon}

</div>

<div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-6">

<div className="flex items-start justify-between">

<div>

<h3 className="text-xl font-bold">

{event.title}

</h3>

<p className="mt-2 text-slate-500">

{event.description}

</p>

</div>

<div className="rounded-full bg-slate-200 px-4 py-2 text-sm">

{event.type.toUpperCase()}

</div>

</div>

<div className="mt-6 grid gap-4 md:grid-cols-2">

<div>

<p className="text-sm text-slate-500">

Probability

</p>

<div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">

<div

className="h-full rounded-full bg-[#1697E8]"

style={{

width:`${event.probability}%`

}}

></div>

</div>

<p className="mt-2 font-semibold">

{event.probability}%

</p>

</div>

<div>

<p className="text-sm text-slate-500">

Financial Impact

</p>

<div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">

<div

className="h-full rounded-full bg-green-500"

style={{

width:`${event.impact}%`

}}

></div>

</div>

<p className="mt-2 font-semibold">

{event.impact}%

</p>

</div>

</div>

</div>

</div>

);

}
