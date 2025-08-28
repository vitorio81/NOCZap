"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routerLogin = void 0;
const express_1 = require("express");
const LoginController_1 = require("../controller/LoginController");
const routerLogin = (0, express_1.Router)();
exports.routerLogin = routerLogin;
const loginController = new LoginController_1.LoginController();
routerLogin.post("/login", loginController.login);
