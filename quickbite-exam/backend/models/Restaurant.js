const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Restaurant name is required"],
      minlength: [2, "Restaurant name must contain at least 2 characters"],
      trim: true
    },
    cuisine: {
      type: String,
      required: [true, "Cuisine is required"],
      minlength: [2, "Cuisine must contain at least 2 characters"],
      trim: true
    },
    rating: {
      type: Number,
      min: [0, "Rating cannot be below 0"],
      max: [5, "Rating cannot exceed 5"],
      default: 0
    },
    isOpen: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Restaurant", restaurantSchema);
