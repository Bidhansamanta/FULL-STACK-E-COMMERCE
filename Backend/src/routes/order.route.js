import { Router } from "express";
import { createNewOrder } from "../controller/order.controller.js";
import { verifyJWT } from "../middleware/verifyJWT.js";

const router = Router();

router.route("/create-order").post(verifyJWT, createNewOrder);

export default router;
