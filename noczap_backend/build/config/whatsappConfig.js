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
exports.disconnectWhatsAppClient = exports.getWhatsAppClient = exports.initializeWhatsAppClient = void 0;
const whatsapp_web_js_1 = require("whatsapp-web.js");
const qrcode_terminal_1 = __importDefault(require("qrcode-terminal"));
let whatsappClient = null;
const initializeWhatsAppClient = () => {
    return new Promise((resolve, reject) => {
        if (whatsappClient) {
            console.log("WhatsApp client already initialized.");
            return resolve(whatsappClient);
        }
        console.log("Initializing WhatsApp client...");
        whatsappClient = new whatsapp_web_js_1.Client({
            authStrategy: new whatsapp_web_js_1.LocalAuth(),
            puppeteer: {
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            }
        });
        whatsappClient.on('qr', qr => {
            console.log('QR RECEIVED', qr);
            qrcode_terminal_1.default.generate(qr, { small: true });
        });
        whatsappClient.on('ready', () => {
            console.log("WhatsApp Client is ready");
            resolve(whatsappClient);
        });
        whatsappClient.on('authenticated', () => {
            console.log("WhatsApp client authenticated successfully");
        });
        whatsappClient.on('auth_failure', msg => {
            console.error("AUTHENTICATE FAILURE", msg);
            reject(new Error("Authentication failed"));
        });
        whatsappClient.on('disconnected', reason => {
            console.log("WhatsApp Cliente was disconnected", reason);
            whatsappClient = null;
        });
        whatsappClient.initialize().catch(err => {
            console.error("Failed to initialize WhatsApp client", err);
            reject(err);
        });
    });
};
exports.initializeWhatsAppClient = initializeWhatsAppClient;
const getWhatsAppClient = () => {
    if (!whatsappClient) {
        throw new Error("WhatsApp client not initialized. Call initializeWhatsAppClient first.");
    }
    return whatsappClient;
};
exports.getWhatsAppClient = getWhatsAppClient;
const disconnectWhatsAppClient = () => __awaiter(void 0, void 0, void 0, function* () {
    if (whatsappClient) {
        console.log("Disconnecting WhatsApp client...");
        yield whatsappClient.destroy();
        whatsappClient = null;
        console.log("WhatsApp client disconnected.");
    }
});
exports.disconnectWhatsAppClient = disconnectWhatsAppClient;
