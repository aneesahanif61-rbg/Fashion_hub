import express from "express";
import { startPayment, simulatePayment } from "../controllers/paymentcontroller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/easypaisa/:orderId", startPayment);
router.post("/easypaisa/:orderId/simulate", simulatePayment);

export default router;