// src/router/routerWhatsapp.ts
import { Router } from 'express';
import { WhatsAppController } from '../controller/WhatsappController';

const routerWhatsApp = Router();
const whatsappController = new WhatsAppController();

routerWhatsApp.post(
  "/whatsapp/send-message",
  whatsappController.sendMessage.bind(whatsappController)
);
routerWhatsApp.get(
  "/whatsapp/contact/:contactId",
  whatsappController.getContactDetails.bind(whatsappController)
);

export { routerWhatsApp };