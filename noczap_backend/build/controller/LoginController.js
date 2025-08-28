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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginController = void 0;
const User_1 = require("../model/User");
const zod_1 = require("zod");
const HttpError_1 = require("../errors/HttpError");
const Jwt_1 = require("../services/Jwt");
const bcrypt_1 = __importDefault(require("bcrypt"));
const LoginRequestSchema = zod_1.z.object({
    email: zod_1.z.email(),
    password: zod_1.z.string().min(6),
});
class LoginController {
    constructor() {
        this.login = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { email, password } = LoginRequestSchema.parse(req.body);
            const user = yield User_1.User.findByEmail(email);
            console.log(user);
            if (!user) {
                throw new HttpError_1.HttpError(401, "Invalid credentials");
            }
            const isPasswordValid = yield bcrypt_1.default.compare(password, user.password);
            if (!isPasswordValid) {
                throw new HttpError_1.HttpError(401, "Invalid credentials");
            }
            if (user.status === "inactive") {
                throw new HttpError_1.HttpError(403, "User is inactive.");
            }
            const payload = { userId: user.id, userName: user.name, userEmail: user.email };
            const token = Jwt_1.Jwt.sign(payload, 3600);
            return res.status(200).json({
                message: "Login successful", token
            });
        });
    }
}
exports.LoginController = LoginController;
