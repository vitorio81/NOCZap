import { Handler } from "express";
import { Jwt } from "../services/Jwt";
import { HttpError } from "../errors/HttpError";
import { z } from "zod";
import { User } from "../model/User"; // Presumindo que User é um modelo Mongoose ou similar

// Define o schema para o header 'authorization'
const authHeaderSchema = z.object({
  authorization: z
    .string()
    .startsWith("Bearer ", "O token deve começar com 'Bearer '") // Mensagem de erro mais clara
    .transform((val) => val.split(" ")[1]),
});

// Estende a interface Request do Express para incluir o campo 'user'
declare global {
  namespace Express {
    interface Request {
      user?: InstanceType<typeof User>;
    }
  }
}

export const authToken: Handler = async (req, res, next) => {
    try {
      const { authorization: token } = authHeaderSchema.parse(req.headers);

      const decoded = Jwt.verify(token);
      console.log("Token decodificado:", decoded); 

      const user = await User.findById(decoded.userId);
      if (!user) {
        return next(
          new HttpError(401, "User not found for the given token.")
        );
      } else if (user.status === "inactive") {
        return next(new HttpError(403, "User is inactive."));
      }
      req.user = user;
      console.log("Authenticated user", user);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return next(new HttpError(400, "Invalid token format or absent."));
      } else if (error instanceof HttpError) {
        return next(error);
      }
      console.error("Error verifying token:", error);
      return next(new HttpError(500, "Internal error whilwe verifying token."));
    }
  };
