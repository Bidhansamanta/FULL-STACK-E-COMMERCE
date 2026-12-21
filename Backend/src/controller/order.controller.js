import { Order } from "../models/order.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHanlder.js";

// Create Order
const createNewOrder = asyncHandler(async (req, res, next) => {
  const {
    shippingInfo,
    orderItem,
    // paymentInfo,
    // itemPrice,
    // taxPrice,
    // shippingPrice,
  } = req.body;

  const newOrder = await Order.create({
    shippingInfo,
    orderItem,
    // paymentInfo,
    // itemPrice,
    // taxPrice,
    // shippingPrice,
    // paidAt: Date.now(),
    user: req.user._id,
  });

  if (!newOrder) {
    return next(
      new ApiError(
        500,
        "Sorry Failed to place the Order, please try after sometime",
      ),
    );
  }

  return res
    .status(201)
    .json(
      new ApiResponse(201, newOrder, "Your Order has been placed Successfully"),
    );
});

// My Order
const getMyOrder = asyncHandler(async (req, res) => {
  const orders = (await Order.find({ user: req.user._id }));

  return res
    .status(200)
    .json(new ApiResponse(200, orders, "Your orders fetched successfully"));
});

export { createNewOrder, getMyOrder };
