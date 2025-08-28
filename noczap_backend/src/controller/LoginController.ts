import { User } from "../model/User";
import { Handler } from "express";
import { z } from "zod";
import { HttpError } from "../errors/HttpError";
import { Jwt } from "../services/Jwt";
import bcrypt from "bcrypt";

const LoginRequestSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
})


export class LoginController {
     login: Handler = async (req, res) => {
        const { email, password } = LoginRequestSchema.parse(req.body) as { email: string; password: string };
        const user = await User.findByEmail(email);
        console.log(user)
        if (!user) {
          throw new HttpError(401, "Invalid credentials");
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          throw new HttpError(401, "Invalid credentials");
        }

        if (user.status === "inactive") {
          throw new HttpError(403, "User is inactive.");
        }

        const payload = {userId: user.id , userName: user.name, userEmail: user.email};
        const token = Jwt.sign(payload, 3600);
        return res.status(200).json({
            message: "Login successful", token
        })
    }


}