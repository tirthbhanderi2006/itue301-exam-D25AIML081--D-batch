import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Utensils, Home, Store, ShoppingBag, ShieldCheck, User, LogOut, LogIn } from "lucide-react";

export default function Navigation() {
  const { customer, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link className="brand" to="/">
          <Utensils size={22} className="brand-icon" />
          <span>QuickBite</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-item">
            <Home size={16} />
            <span>Home</span>
          </Link>
          <Link to="/restaurants" className="nav-item">
            <Store size={16} />
            <span>Restaurants</span>
          </Link>
          {customer && (
            <Link to="/order" className="nav-item">
              <ShoppingBag size={16} />
              <span>Order</span>
            </Link>
          )}
          <Link to="/admin" className="nav-item">
            <ShieldCheck size={16} />
            <span>Admin</span>
          </Link>
        </div>

        <div className="auth-area">
          {customer ? (
            <>
              <Link to="/login" className="user-badge" title="View Profile">
                <User size={15} />
                <span>{customer.name || customer.email}</span>
              </Link>
              <button onClick={logout} className="logout-btn">
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="login-nav-btn">
              <LogIn size={15} />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
