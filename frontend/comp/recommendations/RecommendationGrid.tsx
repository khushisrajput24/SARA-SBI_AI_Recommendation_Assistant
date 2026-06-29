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


            {/* PRODUCT CARDS */}

            <section>

                <h2 className="mb-8 text-3xl font-bold text-white">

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