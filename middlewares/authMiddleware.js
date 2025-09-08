import jwt from "jsonwebtoken";
export const authMiddleware=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1];
    const decoded=jwt.decode(token)
    req.user=decoded;
    next();
}