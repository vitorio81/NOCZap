import { Handler } from "express";
import { HttpError } from "../errors/HttpError";
import { Admin } from "../model/Admin";
import { User } from "../model/User";
import { z } from "zod";
import { Jwt } from "../services/Jwt";

const authHeaderSchema = z.object({
  authorization: z
    .string()
    .startsWith("Bearer ", "O token deve começar com 'Bearer '") // Mensagem de erro mais clara
    .transform((val) => val.split(" ")[1]),
});


export const authAdmin: Handler = async (req, res, next) => {
    try {
        const { authorization: token } = authHeaderSchema.parse(req.headers);
        const decoded = Jwt.verify(token);

        const user = await User.findById(decoded.userId);
        if (user?.isAdmin !== true) {
            return next(new HttpError(403, "Access denied. Admins only."));
        };

        const admin = await Admin.findById(decoded.userId);
        if (!admin) {
        return next(new HttpError(403, "Access denied. Admins only."));
        };
    
        res.status(200).json("Admin authenticated successfully");
        next();
    } catch (error) {
        if (error instanceof z.ZodError) {
        return next(new HttpError(400, "Invalid token format or absent."));
        } else if (error instanceof HttpError) {
        return next(error);
        }
        console.error("Error verifying admin token:", error);
        return next(new HttpError(500, "Internal error while verifying admin token."));
    };
};