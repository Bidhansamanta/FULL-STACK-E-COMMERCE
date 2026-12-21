import { Router } from "express";
import { createNewOrder, getMyOrder } from "../controller/order.controller.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

const router = Router();

router.route("/create-order").post(verifyJWT, createNewOrder);
router.route("/my-orders").get(verifyJWT, getMyOrder);

export default router;
