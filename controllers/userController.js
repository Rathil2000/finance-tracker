import jwt from "jsonwebtoken";
import {pool} from "../config/db.js";
import { createUser, getAllUser, getUserById } from "../models/userModel.js";
import bcrypt from "bcrypt";

export const getUser = async (req, res)=>{
    try{
        const user = await getUserById(req.params.user_id);
        if(!user){
            return res.status(400).json({error: "user not found!."})
        }
        res.json(user);
    }catch(err){
        throw err;
    }
}

export const getUsers = async (req, res)=> {
    try{
        const Users = await getAllUser();
        if(!Users){
            return res.status(400).json({error: "Users not exits!"})
        }
        
        res.json(Users);
    }catch(err){    
        throw err;
    }
}
export const registerUser = async (req, res)=>{
    try{
        const {name, email, password} = req.body;
        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?",[email]);
        if(rows.length > 0){
            return res.status(400).json({message: "User already exists."});
        }
        let salt = await bcrypt.genSalt(10);
        let hashedPassword = await bcrypt.hash(password,salt);
        let userPayload = {
            name,
            email,
            password:hashedPassword
        }
        
        const user_id = await createUser(userPayload);
        res.status(201).json({message:"new user created"});
    }catch(err){
        throw err;
    }   
}

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    const user = rows[0];

    if (!user) return res.status(404).json({ message: "User not found" });
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) return res.status(401).json({ message: "Invalid credentials" });
     const payload = {
        email: user.email,
        user_id: user.user_id  // same level as email
    };
    // Create JWT
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });
    
    // Set cookie (httpOnly for security)
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // set true if using HTTPS
      sameSite: "strict",
      maxAge: 60 * 60 * 1000, // 1 hour
    });
    
    res.json({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
 


