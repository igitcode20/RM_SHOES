import axios from "axios";

const API_URL = "https://rm-shoes-backend.onrender.com";

const api = axios.create({ baseURL: API_URL, timeout: 60000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      if (!window.location.pathname.includes("/login"))
        window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

export const getImagenUrl = (id) => `${API_URL}/api/imagenes/${id}`;

export default api;
