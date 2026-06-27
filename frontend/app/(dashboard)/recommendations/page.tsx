import PageHeader from "@/comp/layout/PageHeader";

import RecommendationGrid from "@/comp/recommendations/RecommendationGrid";

export default function RecommendationPage() {

    return (

        <div className="space-y-8">

            <PageHeader

                title="Recommendation Agent"

                subtitle="AI recommends the most suitable SBI financial products based on your financial behaviour, predicted life events and long-term goals."

            />

            <RecommendationGrid/>

        </div>

    );

}