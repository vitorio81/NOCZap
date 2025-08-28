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
exports.WhatsAppController = void 0;
const WhatsappService_1 = require("../services/WhatsappService");
class WhatsAppController {
    sendMessage(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { to, message } = req.body;
            if (!to || !message) {
                return res
                    .status(400)
                    .json({ error: 'Missing "to" or "message" in request body.' });
            }
            try {
                const whatsappService = new WhatsappService_1.WhatsAppService(); // Instancie aqui!
                yield whatsappService.sendMessage(to, message);
                return res.status(200).json({ message: "Message sent successfully." });
            }
            catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);
                return res.status(500).json({ error: errorMessage });
            }
        });
    }
    getContactDetails(req, res) {
        return __awaiter(this, void 0, void 0, function* () {
            const { contactId } = req.params;
            if (!contactId) {
                return res
                    .status(400)
                    .json({ error: 'Missing "contactId" in request parameters.' });
            }
            try {
                const whatsappService = new WhatsappService_1.WhatsAppService(); // Instancie aqui!
                const contact = yield whatsappService.getContactInfo(contactId);
                return res.status(200).json(contact);
            }
            catch (error) {
                const errorMessage = error instanceof Error ? error.message : String(error);
                return res.status(500).json({ error: errorMessage });
            }
        });
    }
}
exports.WhatsAppController = WhatsAppController;
