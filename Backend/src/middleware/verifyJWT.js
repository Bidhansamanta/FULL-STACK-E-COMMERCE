import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

// Verify JWT
const verifyJWT = async (req, res, next) => {
  try {
    // Get token from cookies
    const cookieToken = req.cookies?.refreshToken;

    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    // Extract token
    const token =
      cookieToken ||
      (authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : null);

    // Check token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    // Verify token
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    // Find user
    const user = await User.findById(decodedToken.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Store user in request
    req.user = user;

    next();
  } catch (error) {
    console.log("JWT Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// Check Role
const checkRole = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    if (req.user.role === "superAdmin") {
      return next();
    }

    return res.status(403).json({
      message: "Unauthorized User",
    });
  } catch (error) {
    console.log("Role Error:", error.message);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { verifyJWT, checkRole };