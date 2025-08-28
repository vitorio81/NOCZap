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
exports.setupGracefulShutdown = void 0;
const whatsappConfig_1 = require("../config/whatsappConfig");
const setupGracefulShutdown = (server) => {
    const shutdown = (signal) => __awaiter(void 0, void 0, void 0, function* () {
        console.log(`${signal} recebido: fechando o servidor HTTP.`);
        yield (0, whatsappConfig_1.disconnectWhatsAppClient)(); // Desconecta o cliente WhatsApp
        server.close(() => {
            console.log('Servidor HTTP fechado.');
            process.exit(0);
        });
    });
    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
};
exports.setupGracefulShutdown = setupGracefulShutdown;
