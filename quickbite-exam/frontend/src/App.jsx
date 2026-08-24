import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import RestaurantsPage from "./pages/RestaurantsPage";
import OrderPage from "./pages/OrderPage";
import LoginPage from "./pages/LoginPage";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));

export default function App() {
  return (
    <>
      <Navigation />

      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/restaurants" element={<RestaurantsPage />} />
          <Route
            path="/order"
            element={
              <ProtectedRoute>
                <OrderPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <Suspense fallback={<p className="loading">Loading Admin Panel...</p>}>
                <AdminPanel />
              </Suspense>
            }
          />
        </Routes>
      </main>
    </>
  );
}
