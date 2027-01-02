import axios from "axios";
import { handleApiError } from "./errorHandler";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
    (response) => response,
    handleApiError
);

export default axiosInstance;