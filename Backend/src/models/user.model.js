
import { model, Schema } from "mongoose";
import crypto from "crypto";

const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: 3,
      maxlength: 30,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 6,
      select: false,
    },

    refreshToken: {
      type: String,
      select: false,
    },

    role: {
      type: String,
      enum: ["superAdmin", "admin", "user"],
      default: "user",
    },

    forgotPassword: {
      type: String,
      select: false,
    },

    forgotPasswordTokenExpiry: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Generate Temporary Token
userSchema.methods.generateTemporaryToken = function () {
  const unHashToken = crypto.randomBytes(20).toString("hex");

  const hashToken = crypto
    .createHash("sha256")
    .update(unHashToken)
    .digest("hex");

  const tokenExpiry = Date.now() + 20 * 60 * 1000;

  return {
    unHashToken,
    hashToken,
    tokenExpiry,
  };
};

const User = model("User", userSchema);

export { User };
