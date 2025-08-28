import { getWhatsAppClient } from "../config/whatsappConfig";
import { Message } from "whatsapp-web.js";

export class WhatsAppService {
  private client;
  
  constructor() {
    this.client = getWhatsAppClient();
  }

  async sendMessage(to: string, message: string): Promise<Message> {
    try {
      const chatId = `${to}@c.us`;
      const sentMessage = await this.client.sendMessage(chatId, message);
      console.log(`Message sent to ${to}: ${message}`);
      return sentMessage;
    } catch (error) {
      console.error(`Failed to send message to ${to}:`, error);
      if (error instanceof Error) {
        throw new Error(`Failed to send message: ${error.message}`);
      } else {
        throw new Error(`Failed to send message: ${String(error)}`);
      }
    };
  };

  async getContactInfo(contactId: string): Promise<any> {
    try {
      const contact = await this.client.getContactById(contactId);
      return contact;
    } catch (error) {
      console.error(`Failed to get contact info for ${contactId}:`, error);
      if (error instanceof Error) {
        throw new Error(`Failed to retrieve contact info: ${error.message}`);
      } else {
        throw new Error(`Failed to retrieve contact info: ${String(error)}`);
      }
    }
  }
};