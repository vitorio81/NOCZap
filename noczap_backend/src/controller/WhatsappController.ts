// src/controller/WhatsappController.ts
import { Request, Response } from "express";
import { WhatsAppService } from "../services/WhatsappService";

export class WhatsAppController {
  
  public async sendMessage(req: Request, res: Response): Promise<Response> {
    const { to, message } = req.body;
    if (!to || !message) {
      return res
        .status(400)
        .json({ error: 'Missing "to" or "message" in request body.' });
    }
    try {
      const whatsappService = new WhatsAppService(); // Instancie aqui!
      await whatsappService.sendMessage(to, message);
      return res.status(200).json({ message: "Message sent successfully." });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return res.status(500).json({ error: errorMessage });
    }
  }

  public async getContactDetails(
    req: Request,
    res: Response
  ): Promise<Response> {
    const { contactId } = req.params;

    if (!contactId) {
      return res
        .status(400)
        .json({ error: 'Missing "contactId" in request parameters.' });
    }

    try {
      const whatsappService = new WhatsAppService(); // Instancie aqui!
      const contact = await whatsappService.getContactInfo(contactId);
      return res.status(200).json(contact);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      return res.status(500).json({ error: errorMessage });
    }
  }
}
