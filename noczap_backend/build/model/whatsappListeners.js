"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupWhatsAppListeners = setupWhatsAppListeners;
const qrcode_terminal_1 = __importDefault(require("qrcode-terminal"));
function setupWhatsAppListeners(client, state) {
    client.on('qr', qr => {
        if (!state.qrCodeGenerated) {
            console.log('----------------------------------------------------');
            console.log('Por favor, escaneie o QR Code abaixo com seu celular:');
            qrcode_terminal_1.default.generate(qr, { small: true });
            console.log('----------------------------------------------------');
            state.setQrCodeGenerated(true);
        }
    });
    client.on("ready", () => {
        console.log("WhatsApp Client está pronto e conectado!");
        state.setReady(true);
        state.setQrCodeGenerated(false);
    });
    client.on("authenticated", () => {
        console.log("WhatsApp Autenticado com sucesso!");
    });
    client.on("auth_failure", (msg) => {
        console.error("Falha na autenticação do WhatsApp:", msg);
        state.setReady(false);
        state.setQrCodeGenerated(false);
    });
    client.on("disconnected", (reason) => {
        console.log("WhatsApp Cliente foi desconectado:", reason);
        state.setReady(false);
        state.setQrCodeGenerated(false);
        setTimeout(() => state.reinitializeClient(), 5000);
    });
}
