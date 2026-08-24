const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"],
      minlength: [2, "Name must contain at least 2 characters"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    role: {
      type: String,
      enum: {
        values: ["Customer", "Restaurant Owner", "Admin"],
        message: "Role must be Customer, Restaurant Owner, or Admin"
      },
      default: "Customer"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Customer", customerSchema);
