import axios from "axios";
import type { Product } from "../types/Product";

const BASE_URL = "https://fakestoreapi.com";

export const getProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${BASE_URL}/products`);
  return response.data;
};
export const getProductById = async (id: string) => {
  const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
  return response.data;
};
