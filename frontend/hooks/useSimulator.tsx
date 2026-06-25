import { useEffect, useState } from "react";
import { getScenarios } from "@/lib/api";

type Scenario = Awaited<ReturnType<typeof getScenarios>> extends Array<infer T> ? T : unknown;

export const useSimulator = () => {
  const [data, setData] = useState<Scenario[]>([]);

  useEffect(() => {
    getScenarios().then(setData);
  }, []);

  return data;
};