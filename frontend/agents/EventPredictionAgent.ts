import { eventPredictionService } from "@/services/eventPredictionService";

import { usePredictionStore } from "@/store/predictionStore";

export class EventPredictionAgent{

static async execute(){

const store=

usePredictionStore.getState();

try{

store.setLoading(true);

const prediction=

await eventPredictionService.predict();

store.setPrediction(prediction);

if(prediction.events.length===0){

store.setError(

"No financial events detected."

);

}

}

catch(error){

console.error(error);

store.setError(

"Unable to fetch predictions."

);

}

finally{

store.setLoading(false);

}

}

}