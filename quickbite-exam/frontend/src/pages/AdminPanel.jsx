import { ShieldCheck, Users, Store, ShoppingBag, Activity } from "lucide-react";

export default function AdminPanel() {
  return (
    <section className="admin-panel">
      <div className="admin-header">
        <ShieldCheck size={28} className="admin-icon" />
        <div>
          <p className="eyebrow">Lazy Loaded Route</p>
          <h1>Admin Panel</h1>
        </div>
      </div>
      <p className="admin-desc">
        This page is dynamically loaded with <code>React.lazy()</code> and rendered inside a <code>Suspense</code> boundary.
      </p>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <Store size={22} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-title">Platform Partners</span>
            <strong>Active Restaurants</strong>
          </div>
        </div>

        <div className="stat-card">
          <ShoppingBag size={22} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-title">Live Orders</span>
            <strong>Realtime Pipeline</strong>
          </div>
        </div>

        <div className="stat-card">
          <Users size={22} className="stat-icon" />
          <div className="stat-info">
            <span className="stat-title">User Accounts</span>
            <strong>Customer Base</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
