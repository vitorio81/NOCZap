import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

let whatsappClient: Client | null = null;

export const initializeWhatsAppClient = (): Promise<Client> =>  {
    return new Promise((resolve, reject) => {
        if (whatsappClient) {
            console.log("WhatsApp client already initialized.");
            return resolve(whatsappClient);
        }

        console.log("Initializing WhatsApp client...");
        whatsappClient = new Client({
            authStrategy: new LocalAuth(),
            puppeteer: {
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox']
            }
        });

        whatsappClient.on('qr', qr => {
            console.log('QR RECEIVED', qr);
            qrcode.generate(qr, { small: true });
        });

        whatsappClient.on('ready', () => {
            console.log("WhatsApp Client is ready");
            resolve(whatsappClient!);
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

export const getWhatsAppClient = (): Client => {
  if (!whatsappClient) {
    throw new Error(
      "WhatsApp client not initialized. Call initializeWhatsAppClient first."
    );
  }
  return whatsappClient;
};

export const disconnectWhatsAppClient = async (): Promise<void> => {
  if (whatsappClient) {
    console.log("Disconnecting WhatsApp client...");
    await whatsappClient.destroy();
    whatsappClient = null;
    console.log("WhatsApp client disconnected.");
  }
};