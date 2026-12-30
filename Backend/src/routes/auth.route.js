import { Router } from "express";
import {
  deleteUser,
  forgetPassword,
  getAllUser,
  getProfile,
  getUserById,
  loginUser,
  logoutUser,
  registerUser,
  resetPassword,
  updateUser,
} from "../controller/auth.controller.js";

import { checkRole, verifyJWT } from "../middleware/verifyJWT.js";
import {
  loginUserValidator,
  userRegistrationValidator,
} from "../validator/index.js";

const router = Router();

router.route("/register-user").post(userRegistrationValidator(), registerUser);
router.route("/login-user").post(loginUserValidator(), loginUser);
router.route("/logout-user").get(verifyJWT, logoutUser);
router.route("/all-user").get(verifyJWT, checkRole, getAllUser);
router.route("/profile").get(verifyJWT, getProfile);
router.route("/all-user/:userId").get(getUserById);
router.route("/update-user/:userId").put(updateUser);
router.route("/delete-user/:userId").delete(deleteUser);
router.route("/forgot-password").post(forgetPassword);
router.route("/reset-password/:refreshToken").post(resetPassword);

export default router;
