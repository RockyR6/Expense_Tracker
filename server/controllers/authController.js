import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";


//Helper to generate JWT token and set HTTP-only cookie
export const generateToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "30d" });

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
}

// @desc    Get current logged-in user
// @route   GET /api/auth/me
export const getMe = async (req, res) => {
  res.status(200).json(req.user);
};


//@desc Register a new user
//@route POST /api/auth/register
//@access Public
export const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({message: "Please fill in all fields"})
        }

        const userExits = await userModel.findOne({ email })

        if(!userExits){
            return res.status(400).json({ message: "User already exists" })
        }

        const salt = await bcrypt.getSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
        })

        generateToken(res, user._id);

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
        })

    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// @desc    Authenticate user & get token
// @route   POST /api/auth/login

export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;

        const user = await userModel.findOne({email})
        const isMatch = user && (await bcrypt.compare(password, user.password))

        if(!isMatch){
            return res.status(401).json({message: "Invalid email or password"})
        }

        generateToken(res, user._id)

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
        })
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
export const logoutUser = (req, res) => {
    res.cookie("jwt", "", {httpOnly: true, expires: new Date(0)})
    res.json({message: "Logged out successfully"})
}