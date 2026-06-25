import PageHeader from "@/comp/layout/PageHeader";

export default function OverviewEventPage() {
  return (
    <div className="space-y-8">

      <PageHeader
        title="Financial Event Prediction"
        subtitle="Predicted life events from your SBI transaction history"
      />

      <div className="grid lg:grid-cols-3 gap-6">

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

          <h2 className="text-xl font-semibold mb-4">
            Predicted Event
          </h2>

          <div className="text-4xl font-bold text-blue-400">
            Home Purchase
          </div>

          <p className="text-slate-400 mt-4">
            Based on your savings growth,
            reduced discretionary spending
            and recent property-related activity.
          </p>

        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

          <h2 className="text-xl font-semibold">
            Confidence
          </h2>

          <div className="mt-8 flex justify-center">

            <div className="h-36 w-36 rounded-full border-[12px] border-blue-500 flex items-center justify-center">

              <span className="text-3xl font-bold">

                82%

              </span>

            </div>

          </div>

        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

          <h2 className="text-xl font-semibold">

            Estimated Timeline

          </h2>

          <div className="mt-10 text-5xl font-bold text-green-400">

            24

          </div>

          <p className="text-slate-400 mt-2">

            Months

          </p>

        </div>

      </div>

      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

        <h2 className="text-xl font-semibold mb-6">

          Factors Used

        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="rounded-xl bg-slate-800 p-4">

            Savings Growth

          </div>

          <div className="rounded-xl bg-slate-800 p-4">

            Spending Reduction

          </div>

          <div className="rounded-xl bg-slate-800 p-4">

            Property Transactions

          </div>

          <div className="rounded-xl bg-slate-800 p-4">

            Investment Behaviour

          </div>

        </div>

      </div>

    </div>
  );
}