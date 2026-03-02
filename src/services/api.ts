import axios from "axios";

const API = axios.create({
  baseURL: "https://your-backend-url.com/api",
});

export const getProducts = async () => {
  return API.get("/products");
};

export const loginUser = async (data: any) => {
  return API.post("/auth/login", data);
};

export const placeOrder = async (data: any) => {
  return API.post("/orders", data);
};