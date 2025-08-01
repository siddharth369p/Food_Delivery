// backend/middleware/authMiddleware.js

import jwt from "jsonwebtoken";
import User from "../models/User.js";

const verifyToken = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Authorization token required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(403).json({ message: "Access denied" });
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

const protectChef = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Chef auth required" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || !user.isChef) {
      return res.status(403).json({ message: "Access denied" });
    }

    // ✅ only send minimal info to avoid bugs
    req.user = {
      _id: user._id,
      name: user.name,
      email: user.email,
      isChef: user.isChef,
    };

    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};


// ✅ Correct way to export multiple named functions in ES Modules
export { verifyToken, protectChef };
