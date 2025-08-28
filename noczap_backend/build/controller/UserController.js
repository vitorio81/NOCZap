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
exports.UserController = void 0;
const User_1 = require("../model/User");
const zod_1 = require("zod");
const HttpError_1 = require("../errors/HttpError");
const error_handler_1 = require("../middlewares/error-handler");
const StoreRequestSchema = zod_1.z.object({
    name: zod_1.z.string(),
    email: zod_1.z.email(),
    password: zod_1.z.string().min(6),
    status: zod_1.z.enum(["active", "inactive"]),
    isAdmin: zod_1.z.boolean().default(false),
});
const UpdateRequestSchema = zod_1.z.object({
    name: zod_1.z.string().optional(),
    email: zod_1.z.email().optional(),
    password: zod_1.z.string().min(6).optional(),
    status: zod_1.z.enum(["active", "inactive"]).optional(),
    isAdmin: zod_1.z.boolean().optional(),
});
class UserController {
    constructor() {
        this.index = (req, res, next) => __awaiter(this, void 0, void 0, function* () {
            try {
                const users = yield User_1.User.findAll();
                return res.json(users);
            }
            catch (error) {
                next(error_handler_1.errorHandler);
            }
        });
        this.store = (req, res) => __awaiter(this, void 0, void 0, function* () {
            //POST /api/users
            const { email, name } = req.body;
            const existingEmail = yield User_1.User.findByEmail(email);
            const existingName = yield User_1.User.findByName(name);
            if (existingEmail || existingName) {
                throw new HttpError_1.HttpError(400, "Dataset already exists with this email or username.");
            }
            const parseBody = StoreRequestSchema.parse(req.body);
            const newUser = yield User_1.User.create(parseBody);
            res.status(201).json(newUser);
        });
        this.show = (req, res) => __awaiter(this, void 0, void 0, function* () {
            //GET /api/users/:id
            const { id } = req.params;
            const user = yield User_1.User.findById(+id);
            if (!user)
                throw new HttpError_1.HttpError(404, "User not found");
            res.status(201).json(user);
        });
        this.update = (req, res) => __awaiter(this, void 0, void 0, function* () {
            //PUT /api/users/:id
            const { id } = req.params;
            const user = UpdateRequestSchema.parse(req.body);
            const updatedUser = yield User_1.User.update(+id, user);
            if (!updatedUser)
                throw new HttpError_1.HttpError(404, "User not found");
            return res.status(201).json(updatedUser);
        });
        this.delete = (req, res) => __awaiter(this, void 0, void 0, function* () {
            //DELETE /api/users/:id
            const { id } = req.params;
            const deleteUser = yield User_1.User.delete(+id);
            if (!deleteUser)
                throw new HttpError_1.HttpError(404, "User not found");
            res.json(deleteUser);
        });
    }
}
exports.UserController = UserController;
