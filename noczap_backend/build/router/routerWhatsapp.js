"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routerWhatsApp = void 0;
// src/router/routerWhatsapp.ts
const express_1 = require("express");
const WhatsappController_1 = require("../controller/WhatsappController");
const routerWhatsApp = (0, express_1.Router)();
exports.routerWhatsApp = routerWhatsApp;
const whatsappController = new WhatsappController_1.WhatsAppController();
routerWhatsApp.post("/whatsapp/send-message", whatsappController.sendMessage.bind(whatsappController));
routerWhatsApp.get("/whatsapp/contact/:contactId", whatsappController.getContactDetails.bind(whatsappController));
