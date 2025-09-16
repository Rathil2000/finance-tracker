// import {poll} from "../config/db";
import { addUserTransaction, getUserMontlyTransaction } from "../models/transactionModel.js";


export const addTransaction = async (req, res) => {
    const {budget_id, amount, type, description}  = req.body;
    console.log(req.user.user_id);
    const filePath = req.file ? req.file.path : null;
    const insertData = {
        user_id: req.user.user_id,
        budget_id: budget_id,
        amount: amount,
        type: type,
        description: description,
        file_url: filePath
        
    };
    
    await addUserTransaction(insertData);
    return res.status(201).json({message: "Transaction added successfully..."})
}

export const getMonthlyTransaction = async (req, res)=> {
    try{
        // console.log(req.c,22)
        const userAllTransaction = await getUserMontlyTransaction(req.user.user_id);
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear();
        const currentMonth = currentDate.getMonth();
        let filteredTransactions  = [];
        if(userAllTransaction){
            filteredTransactions = userAllTransaction.filter((row)=>{
                const txtDate = new Date(row.created_at);
                return (
                    txtDate.getFullYear() === currentYear &&
                    txtDate.getMonth() === currentMonth
                )
            })  
        }
        
        return res.status(200).json(filteredTransactions);
    }catch(error){
        throw error;
    }
}