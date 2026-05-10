import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../../services/productsService";

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
};