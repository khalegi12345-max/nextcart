import { api } from "@/utils/api";
import { AuthResponse, LoginData, RegisterData } from "@/types";

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const { data: res } = await api.post("/auth/login", data);
  return res;
};

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const { data: res } = await api.post("/auth/register", data);
  return res;
};