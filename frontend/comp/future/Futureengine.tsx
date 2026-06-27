"use client";

import {

    useEffect,

    useMemo

} from "react";

import {

    TrendingUp,

    Calendar,

    TriangleAlert,

    Target,

    Sparkles

} from "lucide-react";

import {

    AreaChart,

    Area,

    XAxis,

    YAxis,

    CartesianGrid,

    Tooltip,

    ResponsiveContainer

} from "recharts";

import { getFutureProjection } from "@/services/futureService";

import { useFutureStore } from "@/store/futureStore";

import Timeline from "./Timeline";

export default function FutureEngine(){

const{

data,

selectedYear,

loading,

setFutureData,

setSelectedYear,

setLoading,

setError

}=useFutureStore();

useEffect(()=>{

loadFuture(selectedYear);

},[]);

async function loadFuture(

year:number

){

try{

setLoading(true);

const response=

await getFutureProjection(

"SBI00001",

year

);

setFutureData(response);

}

catch{

setError(

"Unable to load future engine."

);

}

finally{

setLoading(false);

}

}
async function changeYear(

year:number

){

setSelectedYear(year);

await loadFuture(year);

}
const chartData=

useMemo(()=>{

if(!data)return[];

return data.projections.map(

item=>({

year:item.year,

wealth:item.value

})

);

},[data]);

if(loading){

return(

<div className="rounded-3xl bg-white p-20 text-center">

Loading Future Engine...

</div>

);

}
if(!data){

return null;

}
return(

<div className="space-y-8">
    <div className="flex items-center justify-between">

<div>

<p className="text-sm font-semibold uppercase tracking-wider text-[#0C4DA2]">

Agent 6

</p>

<h1 className="mt-2 text-4xl font-bold">

Your Financial Future

</h1>

<p className="mt-2 text-slate-500">

Projected wealth, risks and opportunities over time.

</p>

</div>

<button

className="rounded-xl bg-[#0C4DA2] px-6 py-4 text-white transition hover:bg-[#083A79]"

>

Simulate Alternate Futures

</button>

</div>
<div className="rounded-3xl border border-slate-200 bg-white p-8 shadow">

<div className="mb-8 flex items-center gap-3">

<TrendingUp className="text-[#0C4DA2]"/>

<h2 className="text-2xl font-bold">

Projected Net Worth

</h2>

</div>
<div className="h-[420px]">

<ResponsiveContainer>

<AreaChart

data={chartData}

>

<CartesianGrid

strokeDasharray="4 4"

/>

<XAxis

dataKey="year"

/>

<YAxis/>

<Tooltip/>

<Area

type="monotone"

dataKey="wealth"

stroke="#0C4DA2"

fill="#1697E8"

fillOpacity={0.25}

/>

</AreaChart>

</ResponsiveContainer>

</div>
<div className="h-[420px]">

<ResponsiveContainer>

<AreaChart

data={chartData}

>

<CartesianGrid

strokeDasharray="4 4"

/>

<XAxis

dataKey="year"

/>

<YAxis/>

<Tooltip/>

<Area

type="monotone"

dataKey="wealth"

stroke="#0C4DA2"

fill="#1697E8"

fillOpacity={0.25}

/>

</AreaChart>

</ResponsiveContainer>

</div>
<div className="mt-10">

<p className="mb-4 flex items-center gap-2 text-sm font-medium text-slate-600">

<Calendar size={16}/>

Drag the slider to peek into the future

</p>

<input

type="range"

min={2026}

max={2040}

step={1}

value={selectedYear}

onChange={(e)=>

changeYear(

Number(

e.target.value

)

)

}

className="w-full"

/>

<div className="mt-2 flex justify-between text-sm text-slate-500">

<span>2026</span>

<span>{selectedYear}</span>

<span>2040</span>

</div>

</div>

</div>
<div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">

{/* Net Worth */}

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow">

<div className="mb-5 flex items-center gap-3">

<div className="rounded-xl bg-green-100 p-3">

<TrendingUp className="text-green-600"/>

</div>

<h3 className="font-semibold">

Projected Wealth

</h3>

</div>

<h2 className="text-4xl font-bold text-green-600">

₹{data.summary.projected_networth.toLocaleString()}

</h2>

<p className="mt-3 text-sm text-slate-500">

Expected net worth in {selectedYear}

</p>

</div>

{/* Events */}

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow">

<div className="mb-5 flex items-center gap-3">

<div className="rounded-xl bg-blue-100 p-3">

<Calendar className="text-[#0C4DA2]"/>

</div>

<h3 className="font-semibold">

Likely Events

</h3>

</div>

<div className="space-y-3">

{

data.summary.likely_events.map(

(event,index)=>(

<div

key={index}

className="rounded-xl bg-blue-50 p-3"

>

{event}

</div>

)

)

}

</div>

</div>

{/* Risks */}

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow">

<div className="mb-5 flex items-center gap-3">

<div className="rounded-xl bg-red-100 p-3">

<TriangleAlert className="text-red-500"/>

</div>

<h3 className="font-semibold">

Potential Risks

</h3>

</div>

<div className="space-y-3">

{

data.summary.risks.map(

(risk,index)=>(

<div

key={index}

className="rounded-xl bg-red-50 p-3"

>

{risk}

</div>

)

)

}

</div>

</div>

{/* Opportunities */}

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow">

<div className="mb-5 flex items-center gap-3">

<div className="rounded-xl bg-yellow-100 p-3">

<Sparkles className="text-yellow-500"/>

</div>

<h3 className="font-semibold">

AI Opportunities

</h3>

</div>

<div className="space-y-3">

{

data.summary.opportunities.map(

(item,index)=>(

<div

key={index}

className="rounded-xl bg-yellow-50 p-3"

>

{item}

</div>

)

)

}

</div>

</div>

</div>
<Timeline

events={data.timeline}

/>
<div className="rounded-3xl bg-gradient-to-r from-[#0C4DA2] to-[#1697E8] p-10 text-white">

<h2 className="text-3xl font-bold">

Ready to Explore Alternative Futures?

</h2>

<p className="mt-4 max-w-3xl text-blue-100">

Change your investments, income, loans or life events and compare

multiple financial scenarios instantly using the Future Simulator.

</p>

<button

className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-[#0C4DA2] transition hover:bg-slate-100"

>

Open Future Simulator →

</button>

</div>
</div>

);

}