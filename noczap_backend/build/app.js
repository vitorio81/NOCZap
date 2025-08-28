"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/app.ts
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const routerTask_1 = require("./router/routerTask");
const routerUser_1 = require("./router/routerUser");
const error_handler_1 = require("./middlewares/error-handler");
const routerLogin_1 = require("./router/routerLogin");
const routerWhatsapp_1 = require("./router/routerWhatsapp");
const authToken_1 = require("./middlewares/authToken");
const authAdmin_1 = require("./middlewares/authAdmin");
const setupApp = () => {
    const app = (0, express_1.default)();
    app.use((0, cors_1.default)());
    app.use(body_parser_1.default.json());
    // Rotas da API
    app.use("/api", routerLogin_1.routerLogin);
    app.use("/api", authToken_1.authToken, routerTask_1.routerTask);
    app.use("/api", authAdmin_1.authAdmin, routerUser_1.routerUser);
    app.use("/api", authToken_1.authToken, routerWhatsapp_1.routerWhatsApp);
    // Endpoint raiz para testes
    app.get("/", (req, res) => {
        res.send("API está funcionando!");
    });
    app.use(error_handler_1.errorHandler);
    return app;
};
exports.default = setupApp;
