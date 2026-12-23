import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';


export const protect = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({message: "Not authorized, no token"})
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await userModel.findById(decoded.userId).select("-password")
        
        next();
    } catch (error) {
        res.status(401).json({message: "Not authorized, invalid token"})
    }
}