"use client";

import { SearchX } from "lucide-react";

export default function EmptyPrediction(){

return(

<div className="rounded-3xl border border-slate-200 bg-white p-16 text-center shadow-sm">

<SearchX

size={60}

className="mx-auto text-blue-600"

/>

<h2 className="mt-6 text-2xl font-bold">

No Event Prediction

</h2>

<p className="mt-3 text-slate-500">

The Event Prediction Agent did not detect any
upcoming financial milestone.

</p>

</div>

);

}