import express from "express";
import { addBudget, getBudget, updateBudget } from "../controllers/budgetController.js";
import { authGuard } from "../middlewares/userMiddleware.js";


const budgetRoutes = express.Router();
budgetRoutes.use(authGuard);
budgetRoutes.post("/add-budget",addBudget);
budgetRoutes.put("/updateBudget",updateBudget);
budgetRoutes.get("/getUserBuget",getBudget);
export default budgetRoutes;