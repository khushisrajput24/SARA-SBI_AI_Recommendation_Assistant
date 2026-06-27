"use client";

import PageHeader from "@/comp/layout/PageHeader";
import WelcomeHeader from "@/comp/overview-event/WelcomeHeader";
import EventList from "@/comp/overview-event/EventList";
import EventDetail from "@/comp/overview-event/EventDetail";
import SpendingChart from "@/comp/overview-event/SpendingChart";
import CategoryChart from "@/comp/overview-event/CategoryChart";
import MetricTile from "@/comp/overview-event/MetricTile";
import useEventPrediction from "@/hooks/useEventPrediction";
import EmptyPrediction from "@/comp/overview-event/EmptyPrediction";

import {

Brain,

TrendingUp,

Target,

BadgeDollarSign,

Loader2

} from "lucide-react";

export default function OverviewPage() {

const {

prediction,

loading,

error

}

=

useEventPrediction();

if(loading){

return(

<div className="flex h-[80vh] items-center justify-center">

<Loader2

className="h-10 w-10 animate-spin text-blue-600"

/>

</div>

);

}

if(error){

return(

<div className="rounded-xl border border-red-200 bg-red-50 p-6">

<p className="text-red-600">

{error}

</p>

</div>

);

}
if (
  prediction &&
  prediction.events.length === 0
) {
  return <EmptyPrediction />;
}

return(

<div className="space-y-8">

<PageHeader

title="Event Prediction"

subtitle="AI prediction based on SBI transaction behaviour."

/>

<WelcomeHeader/>

<div className="grid gap-6 lg:grid-cols-4">

<MetricTile

title="Detected Events"

value={

prediction

?

prediction.events.length.toString()

:

"0"

}

subtitle="Predicted Financial Events"

icon={Brain}

/>

<MetricTile

title="Highest Confidence"

value={

prediction

?

`${Math.max(

...prediction.events.map(

e=>e.confidence

)

)}%`

:

"0%"

}

subtitle="Strongest Prediction"

icon={Target}

color="green"

/>

<MetricTile

title="Behaviour Signals"

value="6"

subtitle="Features Analysed"

icon={TrendingUp}

color="orange"

/>

<MetricTile

title="Products"

value={

prediction

?

prediction.events.reduce(

(sum,event)=>

sum+

event.recommended_products.length,

0

).toString()

:

"0"

}

subtitle="Recommended SBI Products"

icon={BadgeDollarSign}

color="purple"

/>

</div>

<div className="grid gap-6 lg:grid-cols-3">

<div className="lg:col-span-2">

<SpendingChart/>

</div>

<CategoryChart/>

</div>

<div className="grid gap-6 xl:grid-cols-12">

<div className="xl:col-span-4">

<EventList/>

</div>

<div className="xl:col-span-8">

<EventDetail/>

</div>

</div>

</div>

);

}