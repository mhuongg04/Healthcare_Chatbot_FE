import axios from "axios";

const authRequestInterceptor = (config) => {
    if (config.headers) {
        config.headers.Authorization = `Bearer ${localStorage.getItem('auth-token')}`;
    }

    return config;
};

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_API_URL || "http://localhost:6060/api"
});

api.interceptors.request.use(authRequestInterceptor);