import {pool} from "../config/db.js";
import { addUserBudget, getBudgetData, updateUserBudget } from "../models/budgetModel.js";

export const addBudget = async (req, res) =>{
    try{
        const {category, limit_amount} = req.body;
        console.log(req.user,111)
        const [rows] = await pool.query("SELECT * FROM budget WHERE category = ?", [category]);
        if(rows.length > 0){
            return res.status(400).json({error:"user already exits given category!."})
        }
       
        const payload = {
            user_id: req.user.user_id,
            category: category,
            limit_amount: limit_amount,
            created_at: new Date()
        }

        await addUserBudget(payload);

        return res.status(201).json({message:"budget Successfully Added.."});
    }catch(error){
        throw error;
    }
}

export const getBudget = async (req, res) => {
    try{
        const getUserBudget = await getBudgetData(req.user.user_id);
        if(!getUserBudget){
            return res.status(400).json({message: "user has no budget data..."})
        }
        return res.status(200).json(getUserBudget);
    }catch(error){
        throw error;
    }
}

export const updateBudget = async (req, res) => {
    try{
        let {budget_id, category, limit_amount} = req.body;
        const [rows] = await pool.query("SELECT * FROM budget WHERE id = ?", [budget_id]);
        
        
        const updatePayload = {
            category: category || rows.category,
            limit_amount: limit_amount || rows.limit_amount,
            user_id: req.user.user_id,
            budget_id: budget_id,
            updated_at: new Date()
        }

        await updateUserBudget(updatePayload);
        return res.status(201).json({message: "budget Updated Successfully..."})
    }catch(error){
        throw error;
    }
}