import { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem("quickbite_customer");
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("quickbite_token") || null
  );

  async function login(credentials) {
    const payload =
      typeof credentials === "string"
        ? { email: credentials, name: "QuickBite Customer" }
        : {
            email: credentials.email,
            name: credentials.name || "QuickBite Customer",
            phone: credentials.phone || "",
            address: credentials.address || "",
            role: credentials.role || "Customer"
          };

    const response = await api.post("/auth/login", payload);

    const { customer, token } = response.data;

    setCustomer(customer);
    setToken(token);

    localStorage.setItem("quickbite_customer", JSON.stringify(customer));
    localStorage.setItem("quickbite_token", token);

    return customer;
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem("quickbite_customer");
    localStorage.removeItem("quickbite_token");
  }

  return (
    <AuthContext.Provider value={{ customer, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
