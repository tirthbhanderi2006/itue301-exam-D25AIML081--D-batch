import { useEffect, useState } from "react";
import api, { authConfig } from "../api";
import { useAuth } from "../context/AuthContext";
import {
  User,
  Phone,
  RotateCcw,
  ShoppingBag,
  Store,
  CheckCircle2,
  AlertCircle,
  Clock,
  MapPin
} from "lucide-react";

export default function OrderPage() {
  const { customer } = useAuth();

  const [form, setForm] = useState({
    restaurantId: "",
    itemName: "",
    quantity: 1,
    deliveryAddress: customer?.address || "",
    price: 120
  });
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Sync customer address dynamically when customer loads
  useEffect(() => {
    if (customer?.address) {
      setForm((current) => ({
        ...current,
        deliveryAddress: current.deliveryAddress || customer.address
      }));
    }
  }, [customer]);

  useEffect(() => {
    api.get("/restaurants").then((response) => {
      const data = response.data.restaurants || [];
      setRestaurants(data);
      const firstOpen = data.find((r) => r.isOpen);
      if (firstOpen) {
        setForm((current) => ({
          ...current,
          restaurantId: firstOpen._id
        }));
      }
    });

    api
      .get("/orders", authConfig())
      .then((response) => setOrders(response.data.orders))
      .catch(() => {});
  }, []);

  const total = Number(form.quantity || 0) * Number(form.price || 0);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    const selectedRestaurant = restaurants.find((r) => r._id === form.restaurantId);
    if (selectedRestaurant && !selectedRestaurant.isOpen) {
      setError("Cannot place order: Selected restaurant is currently closed.");
      return;
    }

    try {
      const response = await api.post(
        "/orders",
        {
          restaurantId: form.restaurantId,
          items: [
            {
              name: form.itemName,
              quantity: Number(form.quantity),
              price: Number(form.price)
            }
          ],
          totalAmount: total
        },
        authConfig()
      );

      setOrders((current) => [response.data.order, ...current]);
      setMessage(`Order created successfully. Total: ₹${total}`);
      setForm((current) => ({
        restaurantId: current.restaurantId,
        itemName: "",
        quantity: 1,
        deliveryAddress: customer?.address || current.deliveryAddress,
        price: 120
      }));
    } catch (err) {
      setError(err.response?.data?.message || "Could not create order");
    }
  }

  return (
    <section>
      <p className="eyebrow">Protected Route</p>
      <h1>Place an Order</h1>

      {customer && (
        <div className="customer-banner">
          <div className="banner-details">
            <span className="banner-item">
              <User size={15} className="inline-icon" />
              <strong>Ordering for:</strong> {customer.name || "Customer"} ({customer.email})
            </span>
            {customer.phone && (
              <span className="banner-item">
                <Phone size={14} className="inline-icon" />
                {customer.phone}
              </span>
            )}
          </div>
          {customer.address && (
            <button
              type="button"
              className="use-saved-btn"
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  deliveryAddress: customer.address
                }))
              }
            >
              <RotateCcw size={13} className="inline-icon" />
              Use Saved Address
            </button>
          )}
        </div>
      )}

      <form className="order-form" onSubmit={handleSubmit}>
        <label>
          Selected Restaurant
          <select
            name="restaurantId"
            value={form.restaurantId}
            onChange={handleChange}
            required
          >
            <option value="">Choose a restaurant</option>
            {restaurants.map((restaurant) => (
              <option
                key={restaurant._id}
                value={restaurant._id}
                disabled={!restaurant.isOpen}
              >
                {restaurant.name} ({restaurant.isOpen ? "Open Now" : "Closed"})
              </option>
            ))}
          </select>
        </label>

        <label>
          Item Name
          <input
            name="itemName"
            value={form.itemName}
            onChange={handleChange}
            placeholder="e.g. Paneer Pizza"
            required
          />
        </label>

        <label>
          Quantity
          <input
            name="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Delivery Address
          <textarea
            name="deliveryAddress"
            value={form.deliveryAddress}
            onChange={handleChange}
            placeholder="Enter delivery address"
            required
          />
        </label>

        <label>
          Price per Item
          <input
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            required
          />
        </label>

        <div className="order-preview">
          <strong>
            Live Total: ₹{total}
          </strong>
          <span className="preview-address">
            <MapPin size={14} className="inline-icon" />
            Address: {form.deliveryAddress || "Not entered"}
          </span>
        </div>

        <button className="primary-btn submit-order-btn" type="submit">
          <ShoppingBag size={18} className="inline-icon" />
          Place Order
        </button>
      </form>

      {message && (
        <p className="success">
          <CheckCircle2 size={16} className="inline-icon" />
          {message}
        </p>
      )}
      {error && (
        <p className="error">
          <AlertCircle size={16} className="inline-icon" />
          {error}
        </p>
      )}

      <h2>My Orders</h2>

      <div className="orders">
        {orders.length === 0 && <p>No orders yet.</p>}

        {orders.map((order) => (
          <article className="order-card" key={order._id}>
            <div>
              <div className="order-restaurant-title">
                <Store size={16} className="inline-icon" />
                <strong>{order.restaurantId?.name || "Restaurant"}</strong>
              </div>
              <p>{order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")}</p>
            </div>
            <div className="order-meta">
              <strong className="order-amount">₹{order.totalAmount}</strong>
              <p className="status-text">
                <Clock size={13} className="inline-icon" />
                {order.status}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
