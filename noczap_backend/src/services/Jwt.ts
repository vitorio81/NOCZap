import jwt from "jsonwebtoken";
import { config } from "../config/env"; 
import { HttpError } from "../errors/HttpError";


export class Jwt {
  private static secretKey: string;

  static {
    if (!config.secretKey) {
      throw new Error(
        "ERRO FATAL: A chave secreta (SECRET_KEY_JWT) não está definida nas variáveis de ambiente. Por favor, configure-a."
      );
    }
    this.secretKey = config.secretKey;
  }

  /**
   * Assina um novo token JWT.
   * @param payload O objeto de dados a ser incluído no token.
   * @param expiresIn O tempo de expiração do token (ex: '1h', '7d', '30m').
   * @returns O token JWT assinado.
   * @throws Erro se a assinatura do token falhar.
   */

  static sign(payload: object, expiresIn: number): string {
    try {
      return jwt.sign(payload, this.secretKey, { expiresIn });
    } catch (error) {
      throw new Error("Error signing JWT token.");
    }
  }
  static verify(token: string): any {
    try {
      return jwt.verify(token, this.secretKey);
    } catch (error: any) {
      // As bibliotecas JWT (como 'jsonwebtoken') geralmente lançam erros com 'name' específico.
      if (error.name === "TokenExpiredError") {
        throw new HttpError(401, "Token de acesso expirado.");
      } else if (error.name === "JsonWebTokenError") {
        // Inclui erros como token malformado, assinatura inválida, etc.
        throw new HttpError(401, "Token de acesso inválido.");
      } else {
        // Para quaisquer outros erros inesperados durante a verificação
        console.error("Erro desconhecido ao verificar o token:", error);
        throw new HttpError(401, "Falha na verificação do token.");
      }
    }
  }
}
