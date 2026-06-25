import { useEffect, useState } from "react";
import { getProduct } from "@/lib/api";

export const useProduct = (id: string) => {
  const [data, setData] = useState<any>();

  useEffect(() => {
    getProduct(id).then(setData);
  }, [id]);

  return data;
};