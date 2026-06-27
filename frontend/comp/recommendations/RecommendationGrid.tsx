"use client";

import ProductCard from "./ProductCard";

import { useRecommendations } from "@/hooks/useRecommendations";

export default function RecommendationGrid() {

    const {

        recommendations,

        loading,

        error

    } = useRecommendations();

    if (loading) {

        return (

            <div className="rounded-3xl bg-white p-20 text-center">

                Loading Recommendations...

            </div>

        );

    }

    if (error) {

        return (

            <div className="rounded-3xl bg-red-50 p-20 text-center text-red-600">

                {error}

            </div>

        );

    }

    if (

        !recommendations ||

        recommendations.recommendations.length===0

    ){

        return(

            <div className="rounded-3xl bg-white p-20 text-center">

                No Recommendations Found

            </div>

        );

    }

    const best=

    recommendations.recommendations[0];

    return(

        <div className="space-y-10">

            {/* BEST */}

            <section className="rounded-3xl border border-blue-200 bg-blue-50 p-8">

                <div className="flex items-center justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase text-blue-700">

                            Best Match

                        </p>

                        <h2 className="mt-3 text-4xl font-bold">

                            {best.recommended_product}

                        </h2>

                        <p className="mt-2 text-slate-600">

                            {best.subtitle}

                        </p>

                    </div>

                    <div className="rounded-full bg-white px-8 py-6 shadow">

                        <h3 className="text-center text-4xl font-bold text-blue-700">

                            {best.confidence}%

                        </h3>

                        <p className="text-sm">

                            Match

                        </p>

                    </div>

                </div>

            </section>

            {/* QUICK COMPARISON */}

            <section className="rounded-3xl bg-white p-8 shadow">

                <h2 className="mb-6 text-2xl font-bold">

                    Quick Comparison

                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b">

                                <th className="py-4 text-left">

                                    Product

                                </th>

                                <th>

                                    Match

                                </th>

                                <th>

                                    Interest

                                </th>

                                <th>

                                    Tenure

                                </th>

                                <th>

                                    Loan

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                recommendations.recommendations.map(

                                    product=>(

                                        <tr

                                            key={product.id}

                                            className="border-b"

                                        >

                                            <td className="py-5">

                                                {product.recommended_product}

                                            </td>

                                            <td>

                                                {product.confidence}%

                                            </td>

                                            <td>

                                                {

                                                    product.product_details.interest_rate

                                                }%

                                            </td>

                                            <td>

                                                {

                                                    product.product_details.tenure

                                                } Years

                                            </td>

                                            <td>

                                                ₹{

                                                    product.product_details.loan_amount.toLocaleString()

                                                }

                                            </td>

                                        </tr>

                                    )

                                )

                            }

                        </tbody>

                    </table>

                </div>

            </section>

            {/* PRODUCT CARDS */}

            <section>

                <h2 className="mb-8 text-3xl font-bold">

                    Recommended Products

                </h2>

                <div className="grid gap-8 lg:grid-cols-3">

                    {

                        recommendations.recommendations.map(

                            product=>

                            <ProductCard

                                key={product.id}

                                product={product}

                            />

                        )

                    }

                </div>

            </section>

        </div>

    );

}