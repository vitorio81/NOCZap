"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authAdmin = void 0;
const HttpError_1 = require("../errors/HttpError");
const Admin_1 = require("../model/Admin");
const User_1 = require("../model/User");
const zod_1 = require("zod");
const Jwt_1 = require("../services/Jwt");
const authHeaderSchema = zod_1.z.object({
    authorization: zod_1.z
        .string()
        .startsWith("Bearer ", "O token deve começar com 'Bearer '") // Mensagem de erro mais clara
        .transform((val) => val.split(" ")[1]),
});
const authAdmin = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { authorization: token } = authHeaderSchema.parse(req.headers);
        const decoded = Jwt_1.Jwt.verify(token);
        const user = yield User_1.User.findById(decoded.userId);
        if ((user === null || user === void 0 ? void 0 : user.isAdmin) !== true) {
            return next(new HttpError_1.HttpError(403, "Access denied. Admins only."));
        }
        ;
        const admin = yield Admin_1.Admin.findById(decoded.userId);
        if (!admin) {
            return next(new HttpError_1.HttpError(403, "Access denied. Admins only."));
        }
        ;
        res.status(200).json("Admin authenticated successfully");
        next();
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            return next(new HttpError_1.HttpError(400, "Invalid token format or absent."));
        }
        else if (error instanceof HttpError_1.HttpError) {
            return next(error);
        }
        console.error("Error verifying admin token:", error);
        return next(new HttpError_1.HttpError(500, "Internal error while verifying admin token."));
    }
    ;
});
exports.authAdmin = authAdmin;
