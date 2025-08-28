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
exports.AdminController = void 0;
const Admin_1 = require("../model/Admin");
const HttpError_1 = require("../errors/HttpError");
const UserService_1 = require("../services/UserService");
const zod_1 = require("zod");
const StoreRequestSchema = zod_1.z.object({
    userId: zod_1.z.number(),
});
class AdminController {
    constructor() {
        this.index = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const admins = yield Admin_1.Admin.findAll();
            return res.status(200).json(admins);
        });
        this.store = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { userId } = StoreRequestSchema.parse(req.body);
            const existingAdmin = yield Admin_1.Admin.findById(userId);
            if (existingAdmin) {
                throw new HttpError_1.HttpError(400, "User is already an admin.");
            }
            const newAdmin = yield Admin_1.Admin.create({ userId });
            res.status(201).json(newAdmin);
        });
        this.delete = (req, res) => __awaiter(this, void 0, void 0, function* () {
            const { id } = req.params;
            const adminDeleted = yield Admin_1.Admin.delete(Number(id));
            if (!adminDeleted) {
                throw new HttpError_1.HttpError(404, "User not found");
            }
            UserService_1.UserService.setAdminStatus(Number(id), false);
            return res.status(200).json({ message: "User successfully demoted!" });
        });
    }
}
exports.AdminController = AdminController;
