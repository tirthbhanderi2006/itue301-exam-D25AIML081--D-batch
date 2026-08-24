import { useEffect, useMemo, useState } from "react";
import api from "../api";
import RestaurantCard from "../components/RestaurantCard";
import { Search, Store, AlertCircle, Loader2 } from "lucide-react";

export default function RestaurantsPage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/restaurants")
      .then((response) => {
        setRestaurants(response.data.restaurants);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "Failed to fetch restaurants");
        setLoading(false);
      });
  }, []);

  const filteredRestaurants = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return restaurants;

    return restaurants.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(query) ||
        restaurant.cuisine.toLowerCase().includes(query)
    );
  }, [restaurants, search]);

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Discover</p>
          <h1>Restaurants</h1>
        </div>

        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            className="search search-with-icon"
            placeholder="Search by name or cuisine..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      {loading && (
        <p className="loading">
          <Loader2 size={18} className="spin inline-icon" />
          Loading restaurants...
        </p>
      )}

      {error && (
        <p className="error">
          <AlertCircle size={16} className="inline-icon" />
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="restaurant-grid">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant._id}
              name={restaurant.name}
              cuisine={restaurant.cuisine}
              rating={restaurant.rating}
              isOpen={restaurant.isOpen}
            />
          ))}
        </div>
      )}

      {!loading && !error && filteredRestaurants.length === 0 && (
        <p>No restaurants match your search.</p>
      )}
    </section>
  );
}
