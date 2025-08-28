"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jwt = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
const HttpError_1 = require("../errors/HttpError");
class Jwt {
    /**
     * Assina um novo token JWT.
     * @param payload O objeto de dados a ser incluído no token.
     * @param expiresIn O tempo de expiração do token (ex: '1h', '7d', '30m').
     * @returns O token JWT assinado.
     * @throws Erro se a assinatura do token falhar.
     */
    static sign(payload, expiresIn) {
        try {
            return jsonwebtoken_1.default.sign(payload, this.secretKey, { expiresIn });
        }
        catch (error) {
            throw new Error("Error signing JWT token.");
        }
    }
    static verify(token) {
        try {
            return jsonwebtoken_1.default.verify(token, this.secretKey);
        }
        catch (error) {
            // As bibliotecas JWT (como 'jsonwebtoken') geralmente lançam erros com 'name' específico.
            if (error.name === "TokenExpiredError") {
                throw new HttpError_1.HttpError(401, "Token de acesso expirado.");
            }
            else if (error.name === "JsonWebTokenError") {
                // Inclui erros como token malformado, assinatura inválida, etc.
                throw new HttpError_1.HttpError(401, "Token de acesso inválido.");
            }
            else {
                // Para quaisquer outros erros inesperados durante a verificação
                console.error("Erro desconhecido ao verificar o token:", error);
                throw new HttpError_1.HttpError(401, "Falha na verificação do token.");
            }
        }
    }
}
exports.Jwt = Jwt;
_a = Jwt;
(() => {
    if (!env_1.config.secretKey) {
        throw new Error("ERRO FATAL: A chave secreta (SECRET_KEY_JWT) não está definida nas variáveis de ambiente. Por favor, configure-a.");
    }
    _a.secretKey = env_1.config.secretKey;
})();
