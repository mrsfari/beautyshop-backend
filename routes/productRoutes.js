const express = require("express");
const router = express.Router();
const Product = require("../models/product");
const { protect, admin } = require("../middleware/auth");

// همه محصولات
router.get("/", async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// یک محصول
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else {
    res.status(404);
    throw new Error("محصول یافت نشد");
  }
});

// اضافه کردن محصول (ادمین)
router.post("/", protect, admin, async (req, res) => {
  const product = new Product({
    name: "محصول نمونه",
    slug: Date.now().toString(),
    category: "دسته نمونه",
    price: 0,
    countInStock: 0,
    description: "توضیحات نمونه",
    image: "",
  });
  const created = await product.save();
  res.status(201).json(created);
});

module.exports = router;
