import { Router } from "express";
import { UserController } from "../controller/UserController";

const routerUser = Router();
const userController = new UserController();

routerUser.get("/users", userController.index);
routerUser.post("/users", userController.store);
routerUser.get("/users/:id", userController.show);
routerUser.put("/users/:id", userController.update);
routerUser.delete("/users/:id", userController.delete);

export { routerUser };