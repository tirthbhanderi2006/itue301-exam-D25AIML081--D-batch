import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/v1"
});

export function getAuthToken() {
  return localStorage.getItem("quickbite_token");
}

export function authConfig() {
  const token = getAuthToken();

  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };
}

export default api;
