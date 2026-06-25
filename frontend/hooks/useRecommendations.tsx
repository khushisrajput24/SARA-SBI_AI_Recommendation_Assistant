import { useEffect, useState } from "react";
import { getRecommendations } from "@/lib/api";

type Recommendations = Awaited<ReturnType<typeof getRecommendations>>;

export const useRecommendations = () => {
  const [data, setData] = useState<Recommendations>([]);

  useEffect(() => {
    getRecommendations().then(setData);
  }, []);

  return data;
};