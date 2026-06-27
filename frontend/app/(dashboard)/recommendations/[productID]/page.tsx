import RecommendationGrid from "@/comp/recommendations/RecommendationGrid";

export default function RecommendationPage() {

    return (

        <main className="space-y-10">

            {/* Hero */}

            <section className="rounded-3xl bg-gradient-to-r from-[#0C4DA2] to-[#1A9CE8] p-10 text-white">

                <p className="text-sm uppercase tracking-widest">

                    Agent 2

                </p>

                <h1 className="mt-4 text-5xl font-bold">

                    AI Recommendation Engine

                </h1>

                <p className="mt-5 max-w-4xl text-blue-100">

                    FutureWise analyzes your financial profile,

                    predicted life events,

                    spending behaviour,

                    savings trend,

                    investment goals,

                    affordability

                    and recommends the three most suitable

                    SBI financial products.

                </p>

            </section>

            <RecommendationGrid/>

        </main>

    );

}