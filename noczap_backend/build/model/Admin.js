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
exports.Admin = void 0;
const pool_1 = require("../config/pool");
;
class Admin {
    constructor(attributes) {
        this.id = attributes.id;
        this.userId = attributes.userId;
        this.assignedAt = attributes.assignedAt;
    }
    static findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, name, email, status, role, created_at AS "createdAt", updated_at AS "updatedAt" FROM users`);
            return rows;
        });
    }
    static findById(userId) {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, user_id AS "userId", assigned_at AS "assignedAt" FROM admins WHERE id = $1`, [userId]);
            return rows[0] ? rows[0] : null;
        });
    }
    static create(attributes) {
        return __awaiter(this, void 0, void 0, function* () {
            const { userId } = attributes;
            const assignedAt = new Date();
            const { rows } = yield (0, pool_1.query)(`INSERT INTO admins (user_id, assigned_at) VALUES ($1, $2) RETURNING id, user_id AS "userId", assigned_at AS "assignedAt"`, [userId, assignedAt]);
            const admin = rows[0];
            if (!admin) {
                throw new Error("Failed to create admin");
            }
            return admin;
        });
    }
    static delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const admin = yield this.findById(id);
            if (!admin) {
                throw new Error("Admin not found");
            }
            const { rows } = yield (0, pool_1.query)(`DELETE FROM admins WHERE id = $1`, [id]);
            const adminDeleted = rows[0] ? rows[0] : null;
            return adminDeleted;
        });
    }
}
exports.Admin = Admin;
;
