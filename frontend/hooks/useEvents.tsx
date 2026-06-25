import { useEffect, useState } from "react";
import { getEvents } from "@/lib/api";
import { EventPrediction } from "@/lib/types";

export const useEvents = () => {
  const [data, setData] = useState<EventPrediction[]>([]);

  useEffect(() => {
    getEvents().then(setData);
  }, []);

  return data;
};