import express from "express";
import { getUser, getUsers, loginUser, registerUser } from "../controllers/userController.js";
import { validateUser } from "../middlewares/userMiddleware.js";

const userRoutes = express.Router();

userRoutes.post("/register",validateUser,registerUser);
userRoutes.post("/login",loginUser);
userRoutes.get("/getUsers",getUsers);
userRoutes.get("/getUser/:user_id",getUser);

export default userRoutes;