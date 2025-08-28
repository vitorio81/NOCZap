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
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const shutdowHandler_1 = require("./middlewares/shutdowHandler");
const startApplication = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Iniciando aplicação...");
        // 1. Inicializar o cliente WhatsApp e configurar os listeners
        //console.log("Inicializando cliente WhatsApp...");
        //await initializeWhatsAppClient();
        //await setupWhatsAppListeners();
        // console.log("Cliente WhatsApp e listeners configurados.");
        // 2. Configurar o aplicativo Express
        console.log("Configurando Express...");
        const app = (0, app_1.default)();
        // 3. Iniciar o servidor Express
        const server = app.listen(env_1.config.port, () => {
            console.log(`Servidor está rodando em http://localhost:${env_1.config.port}`);
        });
        (0, shutdowHandler_1.setupGracefulShutdown)(server);
    }
    catch (error) {
        console.error("Falha crítica ao iniciar a aplicação:", error);
        process.exit(1);
    }
});
startApplication();
