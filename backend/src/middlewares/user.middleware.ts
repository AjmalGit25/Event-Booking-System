import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

interface AuthTokenPayload extends JwtPayload {               // (ref: AI use)
  userId: string;
  role?: string;
}

export const userMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  try {
    // Get token from Cookies or Authorization header 
    const authHeader = req.headers.authorization;
    const cookies = req.cookies?.jwt;

    const token = cookies || (authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : undefined);

    // Check whether token exists
    if (!token) {
      res.status(401).json({ message: "Unauthorized! Please login first." });
      return;
    }

    // Get JWT secret
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      throw new Error("JWT_SECRET is missing in .env");
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Validate payload     (ref: AI use)
    if (
      typeof decoded !== "object" ||
      !decoded ||
      typeof decoded.userId !== "string"
    ) {
      res.status(401).json({ message: "Invalid token payload." });
      return;
    }

    const payload = decoded as AuthTokenPayload;

    // Attach authenticated user to request   (ref: AI use)
    req.user = {
      userId: payload.userId,
      role: typeof payload.role === "string"
        ? payload.role
        : undefined
    };

    // Continue to next middleware/controller
    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token. Please login again." });
  }
};
