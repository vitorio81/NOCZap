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
exports.WhatsAppService = void 0;
const whatsappConfig_1 = require("../config/whatsappConfig");
class WhatsAppService {
    constructor() {
        this.client = (0, whatsappConfig_1.getWhatsAppClient)();
    }
    sendMessage(to, message) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const chatId = `${to}@c.us`;
                const sentMessage = yield this.client.sendMessage(chatId, message);
                console.log(`Message sent to ${to}: ${message}`);
                return sentMessage;
            }
            catch (error) {
                console.error(`Failed to send message to ${to}:`, error);
                if (error instanceof Error) {
                    throw new Error(`Failed to send message: ${error.message}`);
                }
                else {
                    throw new Error(`Failed to send message: ${String(error)}`);
                }
            }
            ;
        });
    }
    ;
    getContactInfo(contactId) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const contact = yield this.client.getContactById(contactId);
                return contact;
            }
            catch (error) {
                console.error(`Failed to get contact info for ${contactId}:`, error);
                if (error instanceof Error) {
                    throw new Error(`Failed to retrieve contact info: ${error.message}`);
                }
                else {
                    throw new Error(`Failed to retrieve contact info: ${String(error)}`);
                }
            }
        });
    }
}
exports.WhatsAppService = WhatsAppService;
;
