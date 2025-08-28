// src/middlewares/whatsappUtils.ts
import {
  getWhatsAppClient,
} from "../config/whatsappConfig";
import { Message } from "whatsapp-web.js";

export const setupWhatsAppListeners = async () => {
  try {
    const client = getWhatsAppClient();
    console.log("Setting up WhatsApp listeners...");

    client.on("message", async (msg: Message) => {
      console.log("MESSAGE RECEIVED", msg.body);

      // Example: Reply to specific messages
      if (msg.body === "!ping") {
        msg.reply("pong");
      } else if (msg.body.startsWith("!echo ")) {
        msg.reply(msg.body.slice(6));
      }

      // You can add more complex logic here:
      // - Store messages in your database
      // - Trigger other API calls
      // - Implement a chatbot
    });

    client.on("message_create", (msg: Message) => {
      // Fired on all message creations, including your own
      if (msg.fromMe) {
        // do something with message we sent!
      }
    });

    client.on("change_state", (state) => {
      console.log("CHANGE STATE", state);
    });

    client.on("change_battery", (batteryInfo) => {
      // Battery changed for the connected device
      const { battery, plugged } = batteryInfo;
      console.log(`Battery: ${battery}% - Plugged: ${plugged}`);
    });

    // Add more listeners as needed based on whatsapp-web.js documentation
    // e.g., 'group_join', 'group_leave', 'call' etc.
  } catch (error) {
    console.error("Error setting up WhatsApp listeners:", error);
  }
};
