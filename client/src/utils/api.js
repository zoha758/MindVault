import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Attach token if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Send the user back to login when the session expires
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem("token")) {
      localStorage.clear();
      window.location.assign("/login");
    }
    return Promise.reject(err);
  }
);

// Authentication functions
export const registerUser = (data) => API.post("/auth/register", data);
export const loginUser = (data) => API.post("/auth/login", data);

// Document functions
export const getDocs = () => API.get("/docs");
export const getDoc = (id) => API.get(`/docs/${id}`);
export const createDoc = (data) => API.post("/docs", data);
export const updateDoc = (id, data) => API.put(`/docs/${id}`, data);
export const deleteDoc = (id) => API.delete(`/docs/${id}`);
export const searchDocs = (q) => API.get(`/docs/search/text?q=${encodeURIComponent(q)}`);
export const semanticSearch = (q) => API.get(`/docs/search/semantic?q=${encodeURIComponent(q)}`);
export const askQuestion = (question) => API.post(`/docs/qa`, { question });
export const getVersions = (id) => API.get(`/docs/${id}/versions`);
export const getMyDocs = () => API.get(`/docs?mine=true`);

