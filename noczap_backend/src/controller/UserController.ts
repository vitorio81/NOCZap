import { Handler } from "express";
import { User } from "../model/User";
import { z } from "zod";
import { HttpError } from "../errors/HttpError";
import { errorHandler } from "../middlewares/error-handler";

const StoreRequestSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(6),
  status: z.enum(["active", "inactive"]),
  isAdmin: z.boolean().default(false),
});

const UpdateRequestSchema = z.object({
  name: z.string().optional(),
  email: z.email().optional(),
  password: z.string().min(6).optional(),
  status: z.enum(["active", "inactive"]).optional(),
  isAdmin: z.boolean().optional(),
});

export class UserController {
  index: Handler = async (req, res, next) => {
    try {
      const users = await User.findAll();
      return res.json(users);
    } catch (error) {
      next(errorHandler)
    }
  };

  store: Handler = async (req, res) => {
    //POST /api/users
    const { email, name } = req.body;
    const existingEmail = await User.findByEmail(email);
    const existingName = await User.findByName(name);
    if (existingEmail || existingName) {
      throw new HttpError(
        400,
        "Dataset already exists with this email or username."
      );
    }
    const parseBody = StoreRequestSchema.parse(req.body);
    const newUser = await User.create(parseBody);
    res.status(201).json(newUser);
  };

  show: Handler = async (req, res) => {
    //GET /api/users/:id
    const { id } = req.params;
    const user = await User.findById(+id);
    if (!user) throw new HttpError(404, "User not found");
    res.status(201).json(user);
  };

  update: Handler = async (req, res) => {
    //PUT /api/users/:id
    const { id } = req.params;
    const user = UpdateRequestSchema.parse(req.body);
    const updatedUser = await User.update(+id, user);
    if (!updatedUser) throw new HttpError(404, "User not found");
    return res.status(201).json(updatedUser);
  };

  delete: Handler = async (req, res) => {
    //DELETE /api/users/:id
    const { id } = req.params;
    const deleteUser = await User.delete(+id);
    if (!deleteUser) throw new HttpError(404, "User not found");
    res.json(deleteUser);
  };
}
