import {pool} from "../config/db.js";

// user section
export const getUserById = async (id)=>{
    const [rows] = await pool.query("SELECT * FROM users WHERE user_id = ?",[id])
    return rows[0];
}

export const getAllUser  = async () => {
    const [rows] = await pool.query("SELECT * FROM users",[])
    return rows;
}

export const createUser = async (userData)=>{
    const [result] = await pool.query ('INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
    [userData.name, userData.email, userData.password]);   
    return result.insertId;
}



