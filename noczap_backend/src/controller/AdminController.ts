import { Handler } from "express";
import { Admin } from "../model/Admin";
import { HttpError } from "../errors/HttpError";
import { UserService } from "../services/UserService";
import { z } from "zod";

const StoreRequestSchema = z.object({
  userId: z.number(),
});

export class AdminController {
  index: Handler = async (req, res) => {
    const admins = await Admin.findAll();
    return res.status(200).json(admins);
  };

  store: Handler = async (req, res) => {
    const { userId } = StoreRequestSchema.parse(req.body);
    const existingAdmin = await Admin.findById(userId);
    if (existingAdmin) {
      throw new HttpError(400, "User is already an admin.");
    }
    const newAdmin = await Admin.create({ userId })
    res.status(201).json(newAdmin);
  };

  delete: Handler = async (req, res) => {
    const { id } = req.params;
    const adminDeleted = await Admin.delete(Number(id));
    if (!adminDeleted) {
      throw new HttpError(404, "User not found");
    }
    UserService.setAdminStatus(Number(id), false)
    return res.status(200).json({ message: "User successfully demoted!" }); 
  };
}