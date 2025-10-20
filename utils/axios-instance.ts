import axios from "axios";
export const axiosInstance = axios.create({
  baseURL: "https://nest-api-public.ixe-agent.io.vn/api/v1/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjU2LCJyb2xlIjoiS2jDoWNoIGjDoG5nIiwic3RhdHVzIjoiQUNUSVZFIiwiZGV2aWNlSWQiOiIxZjAyNWU5NC0zNGEwLTZlZTAtOWVhOC0zMGJiMjA0MjMyY2YiLCJpYXQiOjE3NjA5MjYyMjMsImV4cCI6MTc2MDkyODAyM30.Q9kP9WemmS8MLdzJhz3zSMf5GJCdC_RHyFwZtzxq-cs";
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    
    if (error.response?.status === 401) {
      console.warn("Token hết hạn hoặc không hợp lệ");
    }
    
    if (error.code === 'NETWORK_ERROR' || !error.response) {
      console.error("Network error - check internet connection");
    }
    
    return Promise.reject(error);
  }
);