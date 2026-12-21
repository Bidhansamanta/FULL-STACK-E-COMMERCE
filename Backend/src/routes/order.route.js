import { Router } from "express";
import {
  createNewOrder,
  getAllOrder,
  getMyOrders,
  getOrderById,
} from "../controller/order.controller.js";
import { checkRole, verifyJWT } from "../middleware/verifyJWT.js";

const router = Router();

router.route("/create-order").post(verifyJWT, createNewOrder);
router.route("/my-orders").get(verifyJWT, getMyOrders);
router.route("/my-orders/:orderId").get(verifyJWT, getOrderById);
router.route("/all-orders").get(verifyJWT, checkRole, getAllOrder);

export default router;
