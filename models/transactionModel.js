import {pool} from "../config/db.js";

export const addUserTransaction = async (insertData) => {
    
    const [result] = await pool.query("INSERT INTO transaction (user_id, budget_id, amount, type, description, file_url) VALUES (?, ?, ?, ?, ?, ?)",[insertData.user_id,insertData.budget_id, insertData.amount, insertData.type, insertData.description, insertData.file_url]);
    
    return result.insertId;
}

export const getUserMontlyTransaction = async (id) => {
    const [result] = await pool.query("SELECT * FROM transaction WHERE user_id = ?",[id]);
    return result;
}