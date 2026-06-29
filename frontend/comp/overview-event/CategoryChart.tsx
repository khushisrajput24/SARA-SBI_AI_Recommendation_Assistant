"use client";

import {

ResponsiveContainer,

BarChart,

Bar,

XAxis,

YAxis,

Tooltip,

CartesianGrid,

} from "recharts";

const data = [

{ name: "Rent", amount: 32000 },

{ name: "Jewellery", amount: 122000 },

{ name: "Travel", amount: 69000 },

{ name: "Education", amount: 19000 },

{ name: "Medical", amount: 13000 },

{ name: "Shopping", amount: 91000 },

{ name: "UPI", amount: 37000 },

];

export default function CategoryChart() {

return (

<div className="rounded-3xl border bg-white p-7 shadow-sm">

<h2 className="text-2xl font-bold text-slate-800">

Spending Categories

</h2>

<p className="mb-6 text-slate-500">

Major expense categories

</p>

<div className="h-[360px]">

<ResponsiveContainer>

<BarChart

layout="vertical"

data={data}

margin={{

left: 20,

}}

>

<CartesianGrid strokeDasharray="3 3" />

<XAxis type="number" />

<YAxis

type="category"

dataKey="name"

/>

<Tooltip />

<Bar

dataKey="amount"

fill="#22c55e"

radius={[0,8,8,0]}

/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

);

}