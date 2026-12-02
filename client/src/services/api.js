import axios from "axios";

// One Axios instance for the whole app
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export default api;