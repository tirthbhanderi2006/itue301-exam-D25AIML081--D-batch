import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Store, ShoppingBag, LogIn, ArrowRight } from "lucide-react";

export default function HomePage() {
  const { customer } = useAuth();

  return (
    <section className="hero">
      <div>
        <p className="eyebrow">Food ordering made simple</p>
        <h1>Welcome to QuickBite</h1>
        <p>
          Browse restaurants, choose your favourite food, and place an order
          online.
        </p>

        <div className="actions">
          <Link className="primary-btn" to="/restaurants">
            <Store size={18} className="inline-icon" />
            <span>Browse Restaurants</span>
          </Link>
          <Link className="secondary-btn" to={customer ? "/order" : "/login"}>
            {customer ? (
              <>
                <ShoppingBag size={18} className="inline-icon" />
                <span>Place an Order</span>
              </>
            ) : (
              <>
                <LogIn size={18} className="inline-icon" />
                <span>Login to Order</span>
              </>
            )}
          </Link>
        </div>
      </div>
    </section>
  );
}
