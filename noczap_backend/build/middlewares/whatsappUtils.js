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
exports.setupWhatsAppListeners = void 0;
// src/middlewares/whatsappUtils.ts
const whatsappConfig_1 = require("../config/whatsappConfig");
const setupWhatsAppListeners = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const client = (0, whatsappConfig_1.getWhatsAppClient)();
        console.log("Setting up WhatsApp listeners...");
        client.on("message", (msg) => __awaiter(void 0, void 0, void 0, function* () {
            console.log("MESSAGE RECEIVED", msg.body);
            // Example: Reply to specific messages
            if (msg.body === "!ping") {
                msg.reply("pong");
            }
            else if (msg.body.startsWith("!echo ")) {
                msg.reply(msg.body.slice(6));
            }
            // You can add more complex logic here:
            // - Store messages in your database
            // - Trigger other API calls
            // - Implement a chatbot
        }));
        client.on("message_create", (msg) => {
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
    }
    catch (error) {
        console.error("Error setting up WhatsApp listeners:", error);
    }
});
exports.setupWhatsAppListeners = setupWhatsAppListeners;
