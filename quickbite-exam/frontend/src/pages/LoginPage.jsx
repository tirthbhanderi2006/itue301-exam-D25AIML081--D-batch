import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  User,
  Mail,
  Phone,
  MapPin,
  LogIn,
  LogOut,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Store,
  UserCheck
} from "lucide-react";

export default function LoginPage() {
  const { customer, login, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    role: "Customer"
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.email.trim()) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await login({
        email: formData.email.trim(),
        name: formData.name.trim() || undefined,
        phone: formData.phone.trim() || undefined,
        address: formData.address.trim() || undefined,
        role: formData.role
      });

      setSuccess("Logged in successfully! Redirecting...");
      setTimeout(() => {
        if (formData.role === "Admin") {
          navigate("/admin");
        } else {
          navigate("/order");
        }
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleQuickFill(demoEmail, demoName, demoPhone, demoAddress, demoRole = "Customer") {
    setFormData({
      email: demoEmail,
      name: demoName,
      phone: demoPhone,
      address: demoAddress,
      role: demoRole
    });
  }

  if (customer) {
    return (
      <section className="login-container">
        <div className="login-card">
          <p className="eyebrow">Authentication</p>
          <h1>Account Profile</h1>
          <p className="subtitle">You are currently logged in to QuickBite.</p>

          <div className="profile-info">
            <div className="info-row">
              <span className="info-label">
                <User size={15} className="inline-icon" />
                <strong>Name:</strong>
              </span>
              <span>{customer.name || "N/A"}</span>
            </div>
            <div className="info-row">
              <span className="info-label">
                <Mail size={15} className="inline-icon" />
                <strong>Email:</strong>
              </span>
              <span>{customer.email}</span>
            </div>
            <div className="info-row">
              <span className="info-label">
                <UserCheck size={15} className="inline-icon" />
                <strong>User Role:</strong>
              </span>
              <span className="role-badge">{customer.role || "Customer"}</span>
            </div>
            {customer.phone && (
              <div className="info-row">
                <span className="info-label">
                  <Phone size={15} className="inline-icon" />
                  <strong>Phone:</strong>
                </span>
                <span>{customer.phone}</span>
              </div>
            )}
            {customer.address && (
              <div className="info-row">
                <span className="info-label">
                  <MapPin size={15} className="inline-icon" />
                  <strong>Address:</strong>
                </span>
                <span>{customer.address}</span>
              </div>
            )}
          </div>

          <div className="actions">
            <Link to="/order" className="primary-btn">
              <span>Go to Order Page</span>
              <ArrowRight size={16} className="inline-icon" />
            </Link>
            {customer.role === "Admin" && (
              <Link to="/admin" className="secondary-btn">
                <ShieldCheck size={16} className="inline-icon" />
                <span>Admin Panel</span>
              </Link>
            )}
            <button type="button" onClick={logout} className="secondary-btn">
              <LogOut size={16} className="inline-icon" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="login-container">
      <div className="login-card">
        <p className="eyebrow">User Access</p>
        <h1>User Login</h1>
        <p className="subtitle">
          Sign in or create an account to browse and place food orders.
        </p>

        {error && (
          <p className="error">
            <AlertCircle size={16} className="inline-icon" />
            {error}
          </p>
        )}
        {success && (
          <p className="success">
            <CheckCircle2 size={16} className="inline-icon" />
            {success}
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            <span className="label-text">
              <Mail size={15} className="inline-icon" />
              Email Address <span className="required-star">*</span>
            </span>
            <input
              type="email"
              name="email"
              placeholder="customer@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            <span className="label-text">
              <User size={15} className="inline-icon" />
              Full Name
            </span>
            <input
              type="text"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
            />
          </label>

          <label>
            <span className="label-text">
              <UserCheck size={15} className="inline-icon" />
              User Role <span className="required-star">*</span>
            </span>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="Customer">Customer</option>
              <option value="Restaurant Owner">Restaurant Owner</option>
              <option value="Admin">Admin</option>
            </select>
          </label>

          <label>
            <span className="label-text">
              <Phone size={15} className="inline-icon" />
              Phone Number
            </span>
            <input
              type="tel"
              name="phone"
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            <span className="label-text">
              <MapPin size={15} className="inline-icon" />
              Delivery Address
            </span>
            <textarea
              name="address"
              placeholder="e.g. Room 304, Campus Hostel, CHARUSAT"
              value={formData.address}
              onChange={handleChange}
              rows="3"
            />
          </label>

          <button
            type="submit"
            className="primary-btn submit-btn"
            disabled={loading}
          >
            <LogIn size={17} className="inline-icon" />
            <span>{loading ? "Authenticating..." : "Login / Continue"}</span>
          </button>
        </form>

        <div className="quick-login-section">
          <p className="quick-label">
            <Sparkles size={14} className="inline-icon" />
            Quick fill by user role:
          </p>
          <div className="quick-buttons">
            <button
              type="button"
              className="quick-btn"
              onClick={() =>
                handleQuickFill(
                  "rahul@quickbite.com",
                  "Rahul Sharma",
                  "9876543210",
                  "Flat 201, Shanti Heights, Anand",
                  "Customer"
                )
              }
            >
              <User size={13} className="inline-icon" />
              Customer (Rahul)
            </button>
            <button
              type="button"
              className="quick-btn"
              onClick={() =>
                handleQuickFill(
                  "owner@spicegarden.com",
                  "Chef Vikram",
                  "9898989898",
                  "Spice Garden Kitchen, Anand",
                  "Restaurant Owner"
                )
              }
            >
              <Store size={13} className="inline-icon" />
              Restaurant Owner
            </button>
            <button
              type="button"
              className="quick-btn"
              onClick={() =>
                handleQuickFill(
                  "admin@quickbite.com",
                  "Admin User",
                  "9112233445",
                  "QuickBite HQ, CHARUSAT",
                  "Admin"
                )
              }
            >
              <ShieldCheck size={13} className="inline-icon" />
              Admin
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
