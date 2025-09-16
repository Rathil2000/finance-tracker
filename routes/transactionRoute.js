import express from "express";
import { addTransaction, getMonthlyTransaction } from "../controllers/transactionController.js";
import { authGuard } from "../middlewares/userMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const transactionRoutes = express.Router();
transactionRoutes.use(authGuard);
transactionRoutes.post("/add-transaction",upload.single("file"),addTransaction);
transactionRoutes.get("/getMonthlyTransaction",getMonthlyTransaction);

export default transactionRoutes;