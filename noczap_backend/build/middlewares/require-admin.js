"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireActiveUser = exports.requireAdmin = void 0;
const HttpError_1 = require("../errors/HttpError");
// roleMiddleware.ts
const requireAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== "administrator") {
        return next(new HttpError_1.HttpError(403, "Acesso negado: Requer privilégios de administrador."));
    }
    next();
};
exports.requireAdmin = requireAdmin;
// statusMiddleware.ts
const requireActiveUser = (req, res, next) => {
    if (!req.user || req.user.status === "inactive") {
        return next(new HttpError_1.HttpError(403, "Acesso negado: Usuário inativo."));
    }
    next();
};
exports.requireActiveUser = requireActiveUser;
