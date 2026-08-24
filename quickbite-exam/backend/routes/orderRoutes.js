const express = require("express");
const mongoose = require("mongoose");
const authGuard = require("../middleware/authGuard");
const Order = require("../models/Order");
const Customer = require("../models/Customer");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

router.use(authGuard);

router.post("/", async (req, res, next) => {
  try {
    const { restaurantId, items, totalAmount, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(restaurantId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurantId"
      });
    }

    const customer = await Customer.findOne({ email: req.user.email });
    if (!customer) {
      return res.status(400).json({
        success: false,
        message: "Customer not found"
      });
    }

    const restaurant = await Restaurant.findById(restaurantId);
    if (!restaurant) {
      return res.status(400).json({
        success: false,
        message: "Restaurant not found"
      });
    }

    if (!restaurant.isOpen) {
      return res.status(400).json({
        success: false,
        message: "Cannot place order: Restaurant is currently closed"
      });
    }

    const order = await Order.create({
      customerId: customer._id,
      restaurantId,
      items,
      totalAmount,
      status
    });

    const populated = await order.populate([
      { path: "customerId", select: "name email" },
      { path: "restaurantId", select: "name cuisine" }
    ]);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: populated
    });
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const customer = await Customer.findOne({ email: req.user.email });

    if (!customer) {
      return res.status(200).json({
        success: true,
        orders: []
      });
    }

    const orders = await Order.find({ customerId: customer._id })
      .populate("customerId", "name email")
      .populate("restaurantId", "name cuisine")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", async (req, res, next) => {
  try {
    const allowed = [
      "pending",
      "preparing",
      "out-for-delivery",
      "delivered",
      "cancelled"
    ];

    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status"
      });
    }

    const customer = await Customer.findOne({ email: req.user.email });

    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, customerId: customer?._id },
      { status: req.body.status },
      { new: true, runValidators: true }
    )
      .populate("customerId", "name email")
      .populate("restaurantId", "name cuisine");

    if (!order) {
      return res.status(400).json({
        success: false,
        message: "Order not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Order status updated",
      order
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
