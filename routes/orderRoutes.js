const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const { protect } = require("../middleware/auth");

// 🛒 ثبت سفارش (Checkout)
router.post("/", protect, async (req, res) => {
  try {
    const { orderItems, totalPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "سبد خرید خالی است" });
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      totalPrice,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (err) {
    res.status(500).json({ message: "خطا در ثبت سفارش", error: err.message });
  }
});

// 📦 دیدن سفارش‌های خود کاربر
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت سفارش‌ها", error: err.message });
  }
});

// 👑 فقط ادمین: دیدن همه سفارش‌ها
router.get("/", protect, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: "فقط ادمین دسترسی دارد" });
    }
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "خطا در دریافت سفارش‌ها", error: err.message });
  }
});

module.exports = router;
