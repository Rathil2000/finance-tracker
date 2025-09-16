import {pool} from "../config/db.js";


// budget section

export const addUserBudget = async (budgetData) => {
    
    const [result] = await pool.query("INSERT INTO budget (user_id, category, limit_amount, created_by) VALUES (?, ?, ?, ?)",
        [budgetData.user_id, budgetData.category, budgetData.limit_amount, budgetData.user_id]);
        return result.insertId;
}

export const getBudgetData = async (id) => {
    const [rows] = await pool.query("SELECT * FROM budget WHERE user_id = ? ", [id]);
    return rows;
}

export const updateUserBudget = async (updateBudgetData) => {
    const [result] = await pool.query("UPDATE budget SET category = ? , limit_amount = ? , updated_at = ? , updated_by = ? WHERE id = ? AND user_id = ?", [updateBudgetData.category, updateBudgetData.limit_amount, updateBudgetData.updated_at, updateBudgetData.user_id, updateBudgetData.budget_id,updateBudgetData.user_id]);
    
    return result.insertId;
}