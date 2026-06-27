"use client";

import {

PieChart,

Pie,

Cell,

ResponsiveContainer,

Tooltip,

Legend

} from "recharts";

import { usePredictionStore } from "@/store/predictionStore";

const COLORS = [

"#2563EB",

"#0EA5E9",

"#14B8A6",

"#F59E0B",

"#8B5CF6",

"#EC4899",

"#22C55E"

];

export default function CategoryChart(){

const prediction=

usePredictionStore(

(state)=>state.prediction

);

if(!prediction){

return(

<div className="flex h-[320px] items-center justify-center rounded-3xl border border-slate-200 bg-white shadow-sm">

<p className="text-slate-500">

Waiting for category analysis...

</p>

</div>

);

}

return(

<div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

<div className="mb-6">

<h3 className="text-xl font-bold">

Expense Categories

</h3>

<p className="text-sm text-slate-500">

Transaction Distribution

</p>

</div>

<ResponsiveContainer

width="100%"

height={320}

>

<PieChart>

<Pie

data={

prediction.categoryDistribution

}

dataKey="amount"

nameKey="category"

innerRadius={70}

outerRadius={105}

paddingAngle={4}

>

{

prediction.categoryDistribution.map(

(_,index)=>(

<Cell

key={index}

fill={

COLORS[

index%

COLORS.length

]

}

/>

)

)

}

</Pie>

<Tooltip/>

<Legend/>

</PieChart>

</ResponsiveContainer>

</div>

);

}