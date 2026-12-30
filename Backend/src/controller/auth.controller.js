import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHanlder.js";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import { hashPassword, comparePassword } from "../utils/userPassword.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";
import crypto from "crypto";

// Register User
const registerUser = asyncHandler(async (req, res) => {
  const { userName, email, password } = req.body;

  // 1. Check required fields
  if (!userName || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  // 2. Check existing user
  const isEmailAlreadyExists = await User.findOne({ email });

  if (isEmailAlreadyExists) {
    throw new ApiError(409, "This Email Already Exists");
  }

  // 3. Hash password
  const hashedPassword = await hashPassword(password);

  // 4. Create new user
  const newUser = await User.create({
    userName,
    email,
    password: hashedPassword,
  });

  if (!newUser) {
    throw new ApiError(500, "User Registration Failed");
  }

  // 5. Remove password from response
  const userInfo = await User.findById(newUser._id).select(
    "-password -refreshToken",
  );

  // 6. Send response
  return res
    .status(201)
    .json(new ApiResponse(201, "User Registered Successfully", { userInfo }));
});

// Login User
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Validate fields
  if (!email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  // 2. Find user
  const userInfo = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  if (!userInfo) {
    throw new ApiError(404, "User not found");
  }

  // 3. Compare password
  const isPasswordCorrect = await comparePassword(password, userInfo.password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Password is Incorrect");
  }

  userInfo.isActive = true;

  // 4. Generate refresh token
  const refreshToken = jwt.sign({ id: userInfo._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_SECRET_IN,
  });

  // 5. Save refresh token
  userInfo.refreshToken = refreshToken;

  await userInfo.save({
    validateBeforeSave: false,
  });

  // 6. Cookie options
  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  };
  // 7. Remove sensitive fields
  const loggedInUser = await User.findById(userInfo._id).select(
    "-password -refreshToken",
  );

  // 8. Send response
  return res
    .status(200)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(200, "User Logged In Successfully", {
        userInfo: loggedInUser,
      }),
    );
});

// Logout User
const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user_id,
    { $set: { refreshToken: undefined, isActive: false } },
    { runValidators: "after" },
  );

  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  };

  return res
    .status(200)
    .clearCookie("refreshToken", options)
    .json({ message: "User Logged Out Successfully" });
});

// All User
const getAllUser = asyncHandler(async (req, res) => {
  const allUser = await User.find().select("-password -refreshToken");

  // Send response
  return res.status(200).json(
    new ApiResponse(200, "All Users Fetched Successfully", {
      users: allUser,
    }),
  );
});

// Get User By Id
const getUserById = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new ApiError(404, "User Id Not Found");
  }

  const user = await User.findById(userId).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "User Not Found");
  }

  return res.status(200).json(
    new ApiResponse(200, "User Fetched Successfully", {
      user,
    }),
  );
});

// Get Profile
const getProfile = asyncHandler(async (req, res) => {
  const userId = req.user;

  if (!userId) {
    throw new ApiError(404, "User Id Not Found");
  }

  const user = await User.findById(userId).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "Error Whitle creating User");
  }

  return res.status(200).json(
    new ApiResponse(200, "Profile Fetched Successfully", {
      user,
    }),
  );
});

// Update User
const updateUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (!userId) {
    throw new ApiError(404, "User Id Not Found");
  }

  const updatedUser = await User.findByIdAndUpdate(userId);

  if (!updatedUser) {
    throw new ApiError(404, "Internal Server Error");
  }

  Object.assign(updatedUser, req.body);
  await updatedUser.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(
      new ApiResponse(200, "User Updated Successfully", { user: updatedUser }),
    );
});

// Delete User
const deleteUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  // 1. Check User ID
  if (!userId) {
    throw new ApiError(400, "User ID is Required");
  }

  // 2. Validate MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new ApiError(400, "Invalid User ID");
  }

  // 3. Find and Delete User
  const deletedUser = await User.findByIdAndDelete(userId);

  if (!deletedUser) {
    throw new ApiError(404, "User Not Found");
  }

  // 4. Remove sensitive information
  const userInfo = {
    _id: deletedUser._id,
    userName: deletedUser.userName,
    email: deletedUser.email,
    role: deletedUser.role,
  };

  // 5. Send Response
  return res
    .status(200)
    .json(
      new ApiResponse(200, "User Deleted Successfully", { user: userInfo }),
    );
});

// Forget Password
const forgetPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  // 1. Validate Email
  if (!email) {
    throw new ApiError(400, "Email is Required");
  }

  // 2. Find User
  const requestedUser = await User.findOne({
    email: email.trim().toLowerCase(),
  });

  if (!requestedUser) {
    throw new ApiError(404, "User Not Found");
  }

  // 3. Generate Temporary Token
  const { unHashToken, hashToken, tokenExpiry } =
    requestedUser.generateTemporaryToken();

  // 4. Save Hashed Token
  requestedUser.forgotPassword = hashToken;
  requestedUser.forgotPasswordTokenExpiry = tokenExpiry;

  await requestedUser.save({
    validateBeforeSave: false,
  });

  try {
    // 5. Create Transporter
    const transporter = nodemailer.createTransport({
      host: process.env.MAILTRAP_HOST,
      port: Number(process.env.MAILTRAP_PORT),
      auth: {
        user: process.env.MAILTRAP_USERNAME,
        pass: process.env.MAILTRAP_PASSWORD,
      },
    });

    // 6. Email Options
    const mailOptions = {
      from: process.env.MAILTRAP_SENDEREMAIL,
      to: requestedUser.email,
      subject: "Reset Password Request",
      text: `
        Please use the following link to reset your password:

        ${process.env.FORNTEND_URL}/reset-password/${unHashToken}

        This link will expire in 20 minutes.

        If you did not request a password reset, please ignore this email.
      `,
    };

    // 7. Send Email
    await transporter.sendMail(mailOptions);

    // 8. Send Response
    return res.status(200).json({
      message: "Password Reset Email Sent Successfully",
    });
  } catch (error) {
    // 9. Clear Token if Email Sending Fails
    requestedUser.forgotPassword = undefined;
    requestedUser.forgotPasswordTokenExpiry = undefined;

    await requestedUser.save({
      validateBeforeSave: false,
    });

    console.error("Email Sending Error:", error);

    throw new ApiError(500, "Unable to Send Password Reset Email");
  }
});

// Reset Password
const resetPassword = asyncHandler(async (req, res) => {
  const { refreshToken } = req.params;
  const { password, confirmPassword } = req.body;

  // 1. Validate Token
  if (!refreshToken) {
    throw new ApiError(400, "Sorry, the Token is either Invalid or expired");
  }

  // 2. Validate Password
  if (!password || !confirmPassword) {
    throw new ApiError(400, "All fields are required");
  }

  if (password !== confirmPassword) {
    throw new ApiError(400, "Password and Confirm Password should be same");
  }

  // 3. Hash the Token received from URL
  const hashToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  // 4. Find User using Hashed Token
  const user = await User.findOne({
    forgotPassword: hashToken,
    forgotPasswordTokenExpiry: { $gt: Date.now() },
  });

  if (!user) {
    throw new ApiError(
      400,
      "Sorry, user not found, the Token is either Invalid or expired",
    );
  }

  // 5. Update Password
  user.password = await hashPassword(password);

  // 6. Clear Reset Password Token
  user.forgotPassword = undefined;
  user.forgotPasswordTokenExpiry = undefined;

  // 7. Save Updated User
  await user.save();

  // 8. Send Response
  return res
    .status(200)
    .json(new ApiResponse(200, null, "Password has been reset successfully"));
});

export {
  registerUser,
  loginUser,
  logoutUser,
  getAllUser,
  getUserById,
  getProfile,
  updateUser,
  deleteUser,
  forgetPassword,
  resetPassword,
};
