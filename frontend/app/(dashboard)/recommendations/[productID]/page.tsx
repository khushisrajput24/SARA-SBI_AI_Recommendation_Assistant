"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useRecommendations } from "@/hooks/useRecommendations";

import {
    Loader2,
    BadgeIndianRupee,
    CalendarDays,
    CreditCard,
    Wallet,
    ShieldCheck,
    CheckCircle2,
    Sparkles,
    ArrowRight,
    BarChart3
} from "lucide-react";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    BarChart,
    Bar
} from "recharts";

interface Recommendation {

    id: string;

    recommended_product: string;

    category: string;

    subtitle: string;

    confidence: number;

    loan_suitability_score: number;

    reasons: {

        feature: string;

        value: string;

    }[];

    product_details: {

        loan_amount: number;

        interest_rate: number;

        tenure: number;

        processing_fee: string;

        minimum_income: number;

        minimum_cibil: number;

        benefits: string[];

    };

    affordability_analysis: {

        emi: number;

        emi_ratio: string;

        safe_emi_limit: number;

        headroom: number;

        card_utilisation: string;

        total_payable: number;

        total_interest: number;

        minimum_income_required: number;

    };

    recommended_actions: string[];

}

interface RecommendationResponse {

    customerId: string;

    recommendations: Recommendation[];

}

export default function ProductPage() {

    const { productID } = useParams();

    const {

    recommendations,

    loading

} = useRecommendations();

const product =

recommendations?.recommendations.find(

    item =>

        item.id === productID ||

        item.recommended_product ===

        decodeURIComponent(

            productID as string

        )

);
    if (loading || !recommendations) {

    return (

        <div className="flex h-[80vh] items-center justify-center">

            <Loader2 className="h-12 w-12 animate-spin text-blue-600" />

        </div>

    );

}

if (!product) {
    
    return (

        <div className="p-20 text-center">

            Product Not Found

        </div>

    );

}

        const COLORS = ["#6366F1", "#EC4899"];

        const years = Math.max(
            1,
            Math.round(product.product_details.tenure)
        );

        const principalInterestData = [
            {
                name: "Principal",
                value: product.product_details.loan_amount,
            },
            {
                name: "Interest",
                value: product.affordability_analysis.total_interest,
            },
        ];

        const balanceData = Array.from(
    { length: years },
    (_, i) => {

        const outstanding =
            product.product_details.loan_amount *
            (1 - (i + 1) / years);

        const interestPaid =
            product.affordability_analysis.total_interest *
            ((i + 1) / years);

        return {

            year: i + 1,

            outstanding,

            interestPaid,

        };

    }
);

const emiData = Array.from(
    { length: years },
    (_, i) => {

        return {

            year: i + 1,

            principal:
                product.product_details.loan_amount /
                years,

            interest:
                product.affordability_analysis.total_interest /
                years *
                (years - i),

        };

    }
);

    return(

        <main className="space-y-8">
                        {/* HERO */}

            <section className="rounded-3xl bg-gradient-to-r from-[#0C4DA2] to-[#1A9CE8] p-10 text-white">

                <div className="flex items-start justify-between">

                    <div>

                        <p className="text-sm uppercase tracking-widest opacity-90">

                            AI Recommendation

                        </p>

                        <h1 className="mt-4 text-5xl font-bold">

                            {product.recommended_product}

                        </h1>

                        <p className="mt-4 max-w-3xl text-blue-100">

                            {product.subtitle}

                        </p>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-3">

                            <Sparkles size={18} />

                            <span>

                                Loan Suitability Score

                            </span>

                            <span className="font-bold">

                                {product.loan_suitability_score}/100

                            </span>

                        </div>

                    </div>

                    <div className="rounded-3xl bg-white/10 px-8 py-6 backdrop-blur">

                        <p className="text-sm uppercase">

                            AI Match

                        </p>

                        <h2 className="mt-2 text-5xl font-bold">

                            {product.confidence}%

                        </h2>

                    </div>

                </div>

            </section>


            {/* METRIC CARDS */}

            <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <div className="rounded-3xl bg-white p-7 shadow">

                    <div className="flex items-center justify-between">

                        <span className="text-slate-500">

                            Loan Amount

                        </span>

                        <BadgeIndianRupee className="text-blue-600"/>

                    </div>

                    <h2 className="mt-5 text-4xl font-bold">

                        ₹

                        {product.product_details.loan_amount.toLocaleString()}

                    </h2>

                </div>

                <div className="rounded-3xl bg-white p-7 shadow">

                    <div className="flex items-center justify-between">

                        <span className="text-slate-500">

                            Interest Rate

                        </span>

                        <BarChart3 className="text-blue-600"/>

                    </div>

                    <h2 className="mt-5 text-4xl font-bold">

                        {product.product_details.interest_rate}%

                    </h2>

                </div>

                <div className="rounded-3xl bg-white p-7 shadow">

                    <div className="flex items-center justify-between">

                        <span className="text-slate-500">

                            Tenure

                        </span>

                        <CalendarDays className="text-blue-600"/>

                    </div>

                    <h2 className="mt-5 text-4xl font-bold">

                        {product.product_details.tenure} Years

                    </h2>

                </div>

                <div className="rounded-3xl bg-white p-7 shadow">

                    <div className="flex items-center justify-between">

                        <span className="text-slate-500">

                            Monthly EMI

                        </span>

                        <CreditCard className="text-blue-600"/>

                    </div>

                    <h2 className="mt-5 text-4xl font-bold">

                        ₹

                        {product.affordability_analysis.emi.toLocaleString()}

                    </h2>

                </div>

            </section>

            <section className="grid gap-6 lg:grid-cols-2">

    <div className="rounded-3xl bg-white p-8 shadow">

        <h2 className="mb-6 text-2xl font-bold">

            Principal vs Interest

        </h2>

        <ResponsiveContainer width="100%" height={320}>

            <PieChart>

                <Pie

                    data={principalInterestData}

                    dataKey="value"

                    nameKey="name"

                    innerRadius={70}

                    outerRadius={110}

                >

                    {

                        principalInterestData.map((_, index)=>(

                            <Cell

                                key={index}

                                fill={COLORS[index]}

                            />

                        ))

                    }

                </Pie>

                <Tooltip/>

                <Legend/>

            </PieChart>

        </ResponsiveContainer>

    </div>

    <div className="rounded-3xl bg-white p-8 shadow">

        <h2 className="mb-6 text-2xl font-bold">

            Outstanding Balance

        </h2>

        <ResponsiveContainer width="100%" height={320}>

            <LineChart data={balanceData}>

                <CartesianGrid strokeDasharray="3 3"/>

                <XAxis dataKey="year"/>

                <YAxis/>

                <Tooltip/>

                <Legend/>

                <Line

                    type="monotone"

                    dataKey="outstanding"

                    stroke="#06B6D4"

                    strokeWidth={3}

                />

                <Line

                    type="monotone"

                    dataKey="interestPaid"

                    stroke="#EC4899"

                    strokeWidth={3}

                />

            </LineChart>

        </ResponsiveContainer>

    </div>

</section>

<section>

<div className="rounded-3xl bg-white p-8 shadow">

<h2 className="mb-6 text-2xl font-bold">

Loan Composition

</h2>

<ResponsiveContainer width="100%" height={350}>

<BarChart data={emiData}>

<CartesianGrid strokeDasharray="3 3"/>

<XAxis dataKey="year"/>

<YAxis/>

<Tooltip/>

<Legend/>

<Bar
dataKey="principal"
fill="#6366F1"
/>

<Bar
dataKey="interest"
fill="#EC4899"
/>

</BarChart>

</ResponsiveContainer>

</div>

</section>
                        {/* AFFORDABILITY */}

            <section className="grid gap-6 lg:grid-cols-12">

                <div className="lg:col-span-8">

    <div className="rounded-3xl bg-white p-8 shadow h-full">

                    <div className="mb-8 flex items-center gap-3">

                        <Wallet className="text-green-600"/>

                        <div>

                            <h2 className="text-2xl font-bold">

                                Affordability Analysis

                            </h2>

                            <p className="text-slate-500">

                                Generated from your income, CIBIL score and AI recommendation engine.

                            </p>

                        </div>

                    </div>

                    {/* EMI Ratio */}

                    <div className="mb-8">

                        <div className="mb-2 flex justify-between">

                            <span className="font-medium">

                                EMI Ratio

                            </span>

                            <span className="font-bold text-green-600">

                                {product.affordability_analysis.emi_ratio}

                            </span>

                        </div>

                        <div className="h-3 rounded-full bg-slate-200">

                            <div

                                className="h-3 rounded-full bg-green-500"

                                style={{

                                    width:

                                    product.affordability_analysis.emi_ratio

                                }}

                            />

                        </div>

                    </div>

                    {/* Safe EMI */}

                    <div className="mb-8">

                        <div className="mb-2 flex justify-between">

                            <span className="font-medium">

                                Safe EMI Limit

                            </span>

                            <span className="font-bold text-blue-600">

                                ₹

                                {product.affordability_analysis.safe_emi_limit.toLocaleString()}

                            </span>

                        </div>

                        <div className="h-3 rounded-full bg-slate-200">

                            <div

                                className="h-3 w-[75%] rounded-full bg-blue-500"

                            />

                        </div>

                    </div>

                    {/* Card Utilisation */}

                    <div>

                        <div className="mb-2 flex justify-between">

                            <span className="font-medium">

                                Credit Card Utilisation

                            </span>

                            <span className="font-bold text-orange-600">

                                {

                                    product.affordability_analysis.card_utilisation

                                }

                            </span>

                        </div>
                        

                        <div className="h-3 rounded-full bg-slate-200">

                            <div

                                className="h-3 rounded-full bg-orange-500"

                                style={{

                                    width:

                                    product.affordability_analysis.card_utilisation

                                }}

                            />

                        </div>
                        <div className="mt-10 grid gap-5 md:grid-cols-4">

    <div className="rounded-2xl border bg-slate-50 p-5">

        <p className="text-xs uppercase tracking-wide text-slate-500">

            Total Payable

        </p>

        <h3 className="mt-3 text-3xl font-bold">

            ₹

            {product.affordability_analysis.total_payable.toLocaleString()}

        </h3>

    </div>

    <div className="rounded-2xl border bg-slate-50 p-5">

        <p className="text-xs uppercase tracking-wide text-slate-500">

            Total Interest

        </p>

        <h3 className="mt-3 text-3xl font-bold">

            ₹

            {product.affordability_analysis.total_interest.toLocaleString()}

        </h3>

    </div>

    <div className="rounded-2xl border bg-slate-50 p-5">

        <p className="text-xs uppercase tracking-wide text-slate-500">

            Minimum Income

        </p>

        <h3 className="mt-3 text-3xl font-bold">

            ₹

            {product.product_details.minimum_income.toLocaleString()}

        </h3>

    </div>

    <div className="rounded-2xl border bg-slate-50 p-5">

        <p className="text-xs uppercase tracking-wide text-slate-500">

            Minimum CIBIL

        </p>

        <h3 className="mt-3 text-3xl font-bold">

            {product.product_details.minimum_cibil}

        </h3>

    </div>

</div>

                    </div>

                </div>
                </div>   {/* closes lg:col-span-8 */}
                <div className="lg:col-span-4">

    <div className="rounded-3xl bg-white p-8 shadow h-full">

        <div className="mb-8 flex items-center gap-3">

            <ShieldCheck className="text-green-600" />

            <div>

                <h2 className="text-2xl font-bold">

                    Product Benefits

                </h2>

                <p className="text-slate-500">

                    Advantages offered with this SBI product.

                </p>

            </div>

        </div>

        <div className="space-y-4">

            {product.product_details.benefits.map(

                (benefit, index) => (

                    <div

                        key={index}

                        className="flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4"

                    >

                        <CheckCircle2

                            className="text-green-600"

                            size={20}

                        />

                        <span>{benefit}</span>

                    </div>

                )

            )}

        </div>

    </div>

</div>

            </section>
                        {/* AI REASONS & BENEFITS */}

                        {/* APPLICATION */}

            <section className="rounded-3xl bg-gradient-to-r from-[#0C4DA2] to-[#1A9CE8] p-10 text-white">

                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h2 className="text-3xl font-bold">

                            Ready to Apply?

                        </h2>

                        <p className="mt-4 max-w-2xl text-blue-100">

                            Based on your financial profile, AI predicts that

                            <span className="font-semibold">

                                {" "}{product.recommended_product}{" "}

                            </span>

                            is the most suitable SBI product for you.

                            You can continue your application,

                            talk to an AI Advisor,

                            or verify your eligibility.

                        </p>

                    </div>

                    <div className="rounded-3xl bg-white/10 p-8 backdrop-blur">

                        <p className="text-sm uppercase tracking-wider">

                            AI Confidence

                        </p>

                        <h2 className="mt-3 text-5xl font-bold">

                            {product.confidence}%

                        </h2>

                    </div>

                </div>

                <div className="mt-10 grid gap-5 md:grid-cols-3">

                    <button

                        className="rounded-2xl bg-white px-6 py-4 font-semibold text-[#0C4DA2] transition hover:scale-105"

                    >

                        Apply Now

                    </button>

                    <button

                        onClick={() => {

                            window.location.href = "/advisor";

                        }}

                        className="rounded-2xl border border-white px-6 py-4 font-semibold transition hover:bg-white hover:text-[#0C4DA2]"

                    >

                        Talk to AI Advisor

                    </button>

                    <button

                        className="rounded-2xl border border-white px-6 py-4 font-semibold transition hover:bg-white hover:text-[#0C4DA2]"

                    >

                        Check Eligibility

                    </button>

                </div>

            </section>

        </main>

    );

}