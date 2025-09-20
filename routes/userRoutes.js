const express = require("express");
const router = express.Router();

// نمونه تستی: /api/users/test
router.get("/test", (req, res) => {
  res.json({ message: "User route is working!" });
});

module.exports = router;
