import { Router } from "express";
import { AdminController } from "../controller/AdminController";

const routerAdmin = Router();
const adminController = new AdminController();

routerAdmin.get("/admins", adminController.index);
routerAdmin.post("/admins", adminController.store);
routerAdmin.delete("/admins/:id", adminController.delete);

export { routerAdmin };