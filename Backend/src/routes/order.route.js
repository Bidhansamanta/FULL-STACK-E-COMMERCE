import { Router } from "express";
import {
  createNewOrder,
  getMyOrders,
  getOrderById,
} from "../controller/order.controller.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

const router = Router();

router.route("/create-order").post(verifyJWT, createNewOrder);
router.route("/my-orders").get(verifyJWT, getMyOrders);
router.route("/my-orders/:orderId").get(verifyJWT, getOrderById);

export default router;
