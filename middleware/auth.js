const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ message: "کاربر یافت نشد" });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "توکن معتبر نیست" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "توکن وجود ندارد" });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "فقط ادمین مجاز است" });
  }
};

module.exports = { protect, admin };
