const express = require("express");
const Customer = require("../models/Customer");

const router = express.Router();

router.post("/login", async (req, res, next) => {
  try {
    const {
      name = "QuickBite Customer",
      email,
      phone = "",
      address = "",
      role = "Customer"
    } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required"
      });
    }

    let customer = await Customer.findOne({ email: email.toLowerCase() });

    if (!customer) {
      customer = await Customer.create({
        name,
        email: email.toLowerCase(),
        phone,
        address,
        role
      });
    } else if (role && customer.role !== role) {
      customer.role = role;
      await customer.save();
    }

    const token = `qb_${Buffer.from(customer.email).toString("base64")}`;

    res.status(200).json({
      success: true,
      token,
      customer
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
