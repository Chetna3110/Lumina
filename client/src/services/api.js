import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// Attach token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// AUTH
export const loginUser    = (data) => API.post("/api/auth/login", data);
export const registerUser = (data) => API.post("/api/auth/register", data);

// CHAT
export const sendMessage  = (data) => API.post("/api/chat/send", data);

// PERSONALITY
export const savePersonality = (selected) => API.post("/api/personality/save", { selected });
export const getPersonality  = ()         => API.get("/api/personality");

// MEMORY
export const getMemories   = ()   => API.get("/api/memory");
export const deleteMemory  = (id) => API.delete(`/api/memory/${id}`);
export const clearMemories = ()   => API.delete("/api/memory");

// AVATAR
export const getAvatar  = ()    => API.get("/api/avatar");
export const saveAvatar = (key) => API.post("/api/avatar/save", { avatarKey: key });

export default API;