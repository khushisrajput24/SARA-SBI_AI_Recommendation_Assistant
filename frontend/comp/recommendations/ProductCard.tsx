"use client";

import { useRouter } from "next/navigation";

import { RecommendationProduct } from "@/lib/types";

import { useRecommendationStore } from "@/store/recommendationStore";

interface Props {

    product: RecommendationProduct;

}

export default function ProductCard({

    product

}: Props) {

    const router = useRouter();

    const selectProduct =

        useRecommendationStore(

            state => state.selectProduct

        );

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl">

            {/* TOP */}

            <div className="rounded-t-3xl bg-gradient-to-r from-[#0C4DA2] to-[#25A6E1] p-7 text-white">

                <p className="text-sm opacity-80">

                    {product.category}

                </p>

                <h2 className="mt-2 text-3xl font-bold">

                    {product.recommended_product}

                </h2>

                <p className="mt-3 text-sm">

                    {product.subtitle}

                </p>

            </div>

            {/* BODY */}

            <div className="space-y-6 p-7">

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                        AI Confidence

                    </span>

                    <span className="font-bold text-blue-700">

                        {product.confidence}%

                    </span>

                </div>

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                        Suitability

                    </span>

                    <span className="font-bold text-green-600">

                        {product.loan_suitability_score}%

                    </span>

                </div>

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                        Loan Amount

                    </span>

                    <span className="font-semibold">

                        ₹{product.product_details.loan_amount.toLocaleString()}

                    </span>

                </div>

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                        Interest

                    </span>

                    <span className="font-semibold">

                        {product.product_details.interest_rate}%

                    </span>

                </div>

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">

                        Tenure

                    </span>

                    <span className="font-semibold">

                        {product.product_details.tenure} Years

                    </span>

                </div>

                <button

                    onClick={() => {

                        selectProduct(product);

                        router.push(

                            `/recommendations/${product.id}`

                        );

                    }}

                    className="w-full rounded-xl bg-[#0C4DA2] py-4 font-semibold text-white transition hover:bg-blue-900"

                >

                    Apply Now →

                </button>

            </div>

        </div>

    );

}