import axios from "axios";
import { base_url } from "../api_url/api_url";

const AxiosInstance = axios.create({
   baseURL:base_url
})

AxiosInstance.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default AxiosInstance