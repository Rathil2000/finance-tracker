import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import userRoutes from "./routes/userRoute.js";
import budgetRoutes from "./routes/budgetRoute.js";
import transactionRoutes from "./routes/transactionRoute.js";
const app = express();
dotenv.config();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/",userRoutes);
app.use("/budget",budgetRoutes);
app.use("/transaction",transactionRoutes);
const port = process.env.PORT;
app.listen(port, ()=> {
    console.log(`server is running on port: ${port}`);
})