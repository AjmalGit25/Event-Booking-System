import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";
import * as z from "zod";
import { error } from "node:console";

// =========================== Rgister/Signup ===========================
export const register = async (req: Request, res: Response) => {
  const { fullName, phone, age, email, password } = req.body;
  console.log(req.body);

  if (!fullName || !phone || !age || !email || !password) {
    return res.status(400).json({ message: "All fields are required!" });
  }

  // Validate incoming data with zod
  const userSchema = z.object({
    fullName: z.string().min(3, "Full Name must be at least 3 characters long").max(20),
    phone: z.string().length(10, "Mobile number must be exactly 10 digits"),
    age: z.coerce.number().min(18, "Age must be above 18 years"),
    email: z.email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long").max(12)
  });

  try {
    const result = userSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ message: result.error.issues.map((err) => ({ field: err.path[0], message: err.message })) });
    }

    const { fullName, phone, age, email, password } = result.data;

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      fullName,
      phone,
      age,
      email,
      password: hashedPassword
    });

    return res.status(200).json({ message: "Registeration successful!" });

  } catch (error) {
    console.log("Error while saving data!", error);
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return res.status(409).json({ message: "Email or phone number already exists!" });
    }

    return res.status(500).json({ message: "Internal server error!" });
  }
}



// =========================== Login/Signin ===========================
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    // User authentication ------------------------------
    // Check email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(409).json({ message: "Invalid email or password" });
    }

    // Check password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(409).json({ message: "Invalid email or password" });
    }


    // Generate JWT ------------------------------------
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is missing!");
    }

    const token = jwt.sign(
      { userId: user._id.toString(), role: user.role },       // payload
      JWT_SECRET,                                             // secretOrPrivateKey
      { expiresIn: "1d" }                                     // options
    );


    const isProduction = process.env.NODE_ENV === "production";

    // Send Cookie ------------------------------------
    res.cookie("jwt", token, {
      httpOnly: true,             // JavaScript running in the browser cannot read cookie. This is intentional for security.
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000       // Expires in 1 day
    });

    const safeUser = await User.findOne({ email }).select("-password");
    return res.status(200).json({ message: "Login successful!", token, user: safeUser });

  } catch (error) {
    console.log("Error while fetching login data!", error);
    return res.status(500).json({ message: "Internal server error!" });
  }
}



// =========================== Login/Signin ===========================
export const logout = async (req: Request, res: Response) => {
  res.clearCookie("jwt");

  return res.status(200).json({ message: "Logged out successfully!" });
}


// ================== GetMe Route (To read JWT of Client) ===================
export const getMe = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user!.userId).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found!" });
    }

    return res.status(200).json({ message: "User found!", user });

  } catch (error) {
    console.log("Error while finding user: ", error);
    return res.status(500).json({ message: "Internal server error!" });
  }
};