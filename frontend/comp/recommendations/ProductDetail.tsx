"use client";

import { useRecommendationStore } from "@/store/recommendationStore";

export default function ProductDetail() {

    const product = useRecommendationStore(

        state => state.selectedProduct

    );

    if (!product) {

        return (

            <div className="flex h-[70vh] items-center justify-center">

                <div className="rounded-3xl bg-white p-12 shadow">

                    <h2 className="text-3xl font-bold">

                        No Recommendation Selected

                    </h2>

                    <p className="mt-4 text-slate-500">

                        Please select a product first.

                    </p>

                </div>

            </div>

        );

    }

    return (

        <div className="space-y-10">

            {/* HERO */}

            <section className="rounded-3xl bg-gradient-to-r from-[#0C4DA2] via-[#1565C0] to-[#1EA7FD] p-10 text-white shadow-xl">

                <div className="flex flex-col justify-between gap-10 xl:flex-row">

                    <div>

                        <span className="rounded-full bg-white/20 px-4 py-2 text-sm">

                            AI Recommended Product

                        </span>

                        <h1 className="mt-6 text-5xl font-bold">

                            {product.recommended_product}

                        </h1>

                        <p className="mt-5 max-w-2xl text-lg text-blue-100">

                            {product.subtitle}

                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-5">

                        <HeroMetric

                            title="AI Match"

                            value={`${product.confidence}%`}

                        />

                        <HeroMetric

                            title="Suitability"

                            value={`${product.loan_suitability_score}%`}

                        />

                        <HeroMetric

                            title="Interest"

                            value={`${product.product_details.interest_rate}%`}

                        />

                        <HeroMetric

                            title="Tenure"

                            value={`${product.product_details.tenure} Years`}

                        />

                    </div>

                </div>

            </section>

            {/* BODY */}

            <div className="grid gap-8 xl:grid-cols-3">

                {/* LEFT */}

                <div className="space-y-8 xl:col-span-2">

                    <Card title="Product Overview">

                        <div className="grid gap-8 md:grid-cols-2">

                            <Info

                                label="Category"

                                value={product.category}

                            />

                            <Info

                                label="Maximum Loan"

                                value={`₹${product.product_details.loan_amount.toLocaleString()}`}

                            />

                            <Info

                                label="Interest Rate"

                                value={`${product.product_details.interest_rate}%`}

                            />

                            <Info

                                label="Processing Fee"

                                value={`${product.product_details.processing_fee}%`}

                            />

                            <Info

                                label="Loan Tenure"

                                value={`${product.product_details.tenure} Years`}

                            />

                            <Info

                                label="Minimum Income"

                                value={`₹${product.product_details.minimum_income.toLocaleString()}`}

                            />

                            <Info

                                label="Minimum CIBIL"

                                value={product.product_details.minimum_cibil}

                            />

                        </div>

                    </Card>

                    <Card title="Key Features">

                        <div className="grid gap-4 md:grid-cols-2">

                            {

                                product.product_details.features.map(

                                    (feature: string, index: number)=>(

                                        <ListItem

                                            key={index}

                                            text={feature}

                                        />

                                    )

                                )

                            }

                        </div>

                    </Card>

                    <Card title="Benefits">

                        <div className="grid gap-4 md:grid-cols-2">

                            {

                                product.product_details.benefits.map(

                                    (benefit: string, index: number)=>(

                                        <ListItem

                                            key={index}

                                            text={benefit}

                                        />

                                    )

                                )

                            }

                        </div>

                    </Card>
                                        <Card title="Required Documents">

                        <div className="grid gap-4 md:grid-cols-2">

                            {

                                product.product_details.documents.map(

                                    (doc: string, index: number)=>(

                                        <ListItem

                                            key={index}

                                            text={doc}

                                        />

                                    )

                                )

                            }

                        </div>

                    </Card>

                </div>

                {/* RIGHT */}

                <div className="space-y-8">

                    {/* AI MATCH */}

                    <Card title="AI Recommendation Score">

                        <div className="space-y-8">

                            <div>

                                <div className="mb-2 flex justify-between">

                                    <span>

                                        Confidence

                                    </span>

                                    <span>

                                        {product.confidence}%

                                    </span>

                                </div>

                                <div className="h-3 rounded-full bg-slate-200">

                                    <div

                                        style={{

                                            width:`${product.confidence}%`

                                        }}

                                        className="h-3 rounded-full bg-blue-600"

                                    />

                                </div>

                            </div>

                            <div>

                                <div className="mb-2 flex justify-between">

                                    <span>

                                        Suitability

                                    </span>

                                    <span>

                                        {product.loan_suitability_score}%

                                    </span>

                                </div>

                                <div className="h-3 rounded-full bg-slate-200">

                                    <div

                                        style={{

                                            width:`${product.loan_suitability_score}%`

                                        }}

                                        className="h-3 rounded-full bg-green-600"

                                    />

                                </div>

                            </div>

                        </div>

                    </Card>

                    {/* AFFORDABILITY */}

                    <Card title="Affordability Analysis">

                        <Metric

                            title="Monthly EMI"

                            value={`₹${product.affordability_analysis.emi.toLocaleString()}`}

                        />

                        <Metric

                            title="EMI Ratio"

                            value={product.affordability_analysis.emi_ratio}

                        />

                        <Metric

                            title="Safe EMI Limit"

                            value={`₹${product.affordability_analysis.safe_emi_limit.toLocaleString()}`}

                        />

                        <Metric

                            title="Headroom"

                            value={`₹${product.affordability_analysis.headroom.toLocaleString()}`}

                        />

                        <Metric

                            title="Total Payable"

                            value={`₹${product.affordability_analysis.total_payable.toLocaleString()}`}

                        />

                        <Metric

                            title="Total Interest"

                            value={`₹${product.affordability_analysis.total_interest.toLocaleString()}`}

                        />

                        <Metric

                            title="Minimum Income"

                            value={`₹${product.affordability_analysis.minimum_income_required.toLocaleString()}`}

                        />

                    </Card>

                    {/* WHY AI */}

                    <Card title="Why AI Recommended This">

                        <div className="space-y-4">

                            {

                                product.reasons.map(

                                    (reason,index)=>(

                                        <div

                                            key={index}

                                            className="rounded-xl border-l-4 border-blue-600 bg-slate-50 p-5"

                                        >

                                            <p className="text-sm uppercase tracking-wide text-slate-500">

                                                {reason.feature}

                                            </p>

                                            <h3 className="mt-2 text-lg font-semibold">

                                                {reason.value}

                                            </h3>

                                        </div>

                                    )

                                )

                            }

                        </div>

                    </Card>

                    {/* ACTIONS */}

                    <Card title="Next Steps">

                        <div className="space-y-4">

                            {

                                product.recommended_actions.map(

                                    (action,index)=>(

                                        <button

                                            key={index}

                                            className="w-full rounded-xl bg-gradient-to-r from-[#0C4DA2] to-[#1EA7FD] py-4 text-lg font-semibold text-white transition duration-300 hover:scale-[1.02]"

                                        >

                                            {action}

                                        </button>

                                    )

                                )

                            }

                        </div>

                    </Card>

                </div>

            </div>

        </div>

    );

}
// ======================================================
// HERO METRIC
// ======================================================

function HeroMetric({

    title,

    value

}:{

    title:string;

    value:string;

}){

    return(

        <div className="rounded-2xl bg-white/15 p-5 backdrop-blur">

            <p className="text-sm text-blue-100">

                {title}

            </p>

            <h3 className="mt-2 text-3xl font-bold">

                {value}

            </h3>

        </div>

    );

}

// ======================================================
// CARD
// ======================================================

function Card({

    title,

    children

}:{

    title:string;

    children:React.ReactNode;

}){

    return(

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-bold text-slate-800">

                {title}

            </h2>

            {children}

        </div>

    );

}

// ======================================================
// METRIC
// ======================================================

function Metric({

    title,

    value

}:{

    title:string;

    value:string;

}){

    return(

        <div className="mb-4 rounded-xl bg-slate-50 p-5">

            <p className="text-sm text-slate-500">

                {title}

            </p>

            <h3 className="mt-2 text-2xl font-bold text-[#0C4DA2]">

                {value}

            </h3>

        </div>

    );

}

// ======================================================
// INFO
// ======================================================

function Info({

    label,

    value

}:{

    label:string;

    value:string|number;

}){

    return(

        <div>

            <p className="text-sm text-slate-500">

                {label}

            </p>

            <h3 className="mt-2 text-xl font-semibold text-slate-800">

                {value}

            </h3>

        </div>

    );

}

// ======================================================
// LIST ITEM
// ======================================================

function ListItem({

    text

}:{

    text:string;

}){

    return(

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">

            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100">

                <svg

                    xmlns="http://www.w3.org/2000/svg"

                    className="h-4 w-4 text-green-600"

                    fill="none"

                    viewBox="0 0 24 24"

                    stroke="currentColor"

                >

                    <path

                        strokeLinecap="round"

                        strokeLinejoin="round"

                        strokeWidth={2}

                        d="M5 13l4 4L19 7"

                    />

                </svg>

            </div>

            <span className="text-slate-700">

                {text}

            </span>

        </div>

    );

}