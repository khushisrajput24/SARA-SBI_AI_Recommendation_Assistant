import { useEffect, useState } from "react";
import { getGoals } from "@/lib/api";

export const useGoals = () => {
  const [data, setData] = useState<Awaited<ReturnType<typeof getGoals>>>([]);

  useEffect(() => {
    getGoals().then(setData);
  }, []);

  return data;
};