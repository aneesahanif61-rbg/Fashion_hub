import Order from "../models/Order.js";
import { isSimulator } from "../config/easypaisa.js";

// Find the order and check that it can still be paid
const getPayableOrder = async (req, res) => {
  const order = await Order.findById(req.params.orderId);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  if (order.user !== req.userId) {
    res.status(403);
    throw new Error("This is not your order");
  }
  if (order.paymentMethod !== "Easypaisa") {
    res.status(400);
    throw new Error("This order is not an Easypaisa order");
  }
  if (order.isPaid) {
    res.status(400);
    throw new Error("This order is already paid");
  }
  if (order.orderStatus !== "Pending") {
    res.status(400);
    throw new Error("This order can no longer be paid");
  }

  return order;
};

// POST /api/payments/easypaisa/:orderId  (start the payment)
export const startPayment = async (req, res) => {
  const order = await getPayableOrder(req, res);

  if (isSimulator()) {
    return res.json({ success: true, mode: "simulator", amount: order.totalPrice });
  }

  // Live Easypaisa is added in Part D
  res.status(501);
  throw new Error("Easypaisa live payment is not set up yet");
};

// POST /api/payments/easypaisa/:orderId/simulate   body: { success: true | false }
export const simulatePayment = async (req, res) => {
  if (!isSimulator()) {
    res.status(403);
    throw new Error("Test payments are turned off");
  }

  const order = await getPayableOrder(req, res);

  if (req.body.success !== true) {
    res.status(400);
    throw new Error("Payment failed. Please try again");
  }

  // The amount is the order's own total from the database, never from the client
  order.isPaid = true;
  order.paidAt = new Date();
  order.transactionId = `SIM-${Date.now()}`;
  await order.save();

  res.json({ success: true, order });
};