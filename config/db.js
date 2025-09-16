import mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"finance",
    connectionLimit: 10,
    queueLimit:10,
    waitForConnection: true
})