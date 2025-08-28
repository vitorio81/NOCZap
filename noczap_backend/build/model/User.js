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
exports.User = void 0;
const pool_1 = require("../config/pool");
const bcrypt_1 = __importDefault(require("bcrypt"));
class User {
    constructor(attributes) {
        this.id = attributes.id;
        this.name = attributes.name;
        this.email = attributes.email;
        this.password = attributes.password;
        this.status = attributes.status;
        this.isAdmin = attributes.isAdmin;
        this.createdAt = attributes.createdAt;
        this.updatedAt = attributes.updatedAt;
    }
    static findAll() {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users`);
            return rows;
        });
    }
    static findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE id = $1`, [id]);
            return rows[0] ? rows[0] : null;
        });
    }
    static findByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE name ILIKE $1`, [`%${name}%`]);
            return rows[0] ? rows[0] : null;
        });
    }
    static findByEmail(email) {
        return __awaiter(this, void 0, void 0, function* () {
            const { rows } = yield (0, pool_1.query)(`SELECT id, name, email, password, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt" FROM users WHERE email = $1`, [email]);
            return rows[0] ? rows[0] : null;
        });
    }
    static create(attributes) {
        return __awaiter(this, void 0, void 0, function* () {
            const { name, email, password, status, isAdmin } = attributes;
            const createdAt = new Date();
            const updatedAt = new Date();
            const hashedPassword = yield bcrypt_1.default.hash(password, 10);
            const { rows } = yield (0, pool_1.query)(`INSERT INTO users (name, email, password, status, is_admin, created_at, updated_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       RETURNING id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt"`, [name, email, hashedPassword, status, isAdmin, createdAt, updatedAt]);
            const user = rows[0];
            if (!user) {
                throw new Error("Erro ao criar usuário");
            }
            return user;
        });
    }
    static update(id, attributes) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = this.findById(id);
            if (!user) {
                return null;
            }
            const updates = [];
            const values = [];
            let paramIndex = 1;
            // Verifica quais atributos foram fornecidos e adiciona à lista de atualizações
            if (attributes.name !== undefined) {
                updates.push(`name = $${paramIndex++}`);
                values.push(attributes.name);
            }
            if (attributes.email !== undefined) {
                updates.push(`email = $${paramIndex++}`);
                values.push(attributes.email);
            }
            if (attributes.password !== undefined) {
                // Criptografa a nova senha antes de atualizar
                const hashedPassword = yield bcrypt_1.default.hash(attributes.password, 10);
                updates.push(`password = $${paramIndex++}`);
                values.push(hashedPassword);
            }
            if (attributes.status !== undefined) {
                updates.push(`status = $${paramIndex++}`);
                values.push(attributes.status);
            }
            if (attributes.isAdmin !== undefined) {
                updates.push(`isAdmin = $${paramIndex++}`);
                values.push(attributes.isAdmin);
            }
            // Sempre atualiza o updatedAt
            updates.push(`updated_at = $${paramIndex++}`);
            values.push(new Date());
            // Se não houver nada para atualizar (além do updatedAt), pode retornar o usuário existente
            if (updates.length === 0) {
                return user;
            }
            // Adiciona o ID do usuário como o último valor para a cláusula WHERE
            values.push(id);
            const setClause = updates.join(", ");
            const sql = `UPDATE users SET ${setClause} WHERE id = $${paramIndex} RETURNING id, name, email, status, is_admin AS "isAdmin", created_at AS "createdAt", updated_at AS "updatedAt"`;
            const { rows } = yield (0, pool_1.query)(sql, values);
            // Retorna o usuário atualizado do banco de dados
            return rows[0] || null;
        });
    }
    static delete(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const user = yield this.findById(id);
            if (!user) {
                return null;
            }
            const { rows } = yield (0, pool_1.query)(`DELETE FROM users WHERE id = $1 RETURNING id, name, email`, [id]);
            const userDeleted = rows[0] ? rows[0] : null;
            return userDeleted;
        });
    }
}
exports.User = User;
