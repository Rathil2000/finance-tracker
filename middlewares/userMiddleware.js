import jwt from "jsonwebtoken";

export const validateUser = (req, res, next) => {
    const { name , email, password} = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ msg: "Not all fields have been entered." });
    }
    next();

}

export const authGuard = (req, res, next) => {
    const authHeder = req.headers["authorization"];
    const token = authHeder && authHeder.split(" ")[1];
    if(!token){
        return res.status(401).json({error:"Access Denied! No Token."})
    }
    jwt.verify(token,process.env.SECRET_KEY,(err,user)=>{
        if(err){
            return res.status(403).json({error:"invalid token."});
        }
        req.user = user;
        
        next();
    })
}