import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../services/productsService";

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
};