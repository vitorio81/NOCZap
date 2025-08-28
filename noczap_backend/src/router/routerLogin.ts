import { Router } from "express";
import { LoginController } from "../controller/LoginController";


const routerLogin = Router();
const loginController = new LoginController();

routerLogin.post("/login", loginController.login);

export { routerLogin };