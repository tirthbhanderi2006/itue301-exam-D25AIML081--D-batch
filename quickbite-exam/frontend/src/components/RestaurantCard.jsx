import { Star, UtensilsCrossed } from "lucide-react";

export default function RestaurantCard({
  name,
  cuisine,
  rating,
  isOpen
}) {
  return (
    <article className="restaurant-card">
      <div className="card-header">
        <h3>{name}</h3>
        <span className={isOpen ? "status open" : "status closed"}>
          {isOpen ? "Open Now" : "Closed"}
        </span>
      </div>

      <p className="card-info">
        <UtensilsCrossed size={15} className="inline-icon" />
        <strong>Cuisine:</strong> {cuisine}
      </p>
      <p className="card-info">
        <Star size={15} className="star-icon inline-icon" />
        <strong>Rating:</strong> {rating ?? "N/A"} / 5
      </p>
    </article>
  );
}
