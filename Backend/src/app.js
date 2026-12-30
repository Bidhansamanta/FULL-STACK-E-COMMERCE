import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

// Data Base Connect
import connectDB from "./config/connectDB.js";

// Auth User Router
import userRouter from "./routes/auth.route.js";

// Product Router
import productRouter from "./routes/product.route.js";

// Order Router
import orderRouter from "./routes/order.route.js";

dotenv.config({
  path: "./.env",
});

const app = express();

const PORT = process.env.PORT || 8005;

app.disable("x-powered-by");

// CORS Configuration
app.use(
  cors({
    origin: "https://shopora-e-commerce-bidhansamanta.netlify.app",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// Backend Health Check
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopORA Backend is Running Successfully",
  });
});

// Auth User Route
app.use("/api/v1/user", userRouter);

// Product Route
app.use("/api/v1/product", productRouter);

// Order Route
app.use("/api/v1/order", orderRouter);

// Database Connection
connectDB();

app.listen(PORT, () => {
  console.log(`Server running PORT Number is ${PORT}`);
});
