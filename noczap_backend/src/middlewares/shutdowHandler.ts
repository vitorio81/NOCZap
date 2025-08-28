
// src/utils/shutdownHandler.ts
import { Server } from 'http';
import { disconnectWhatsAppClient } from '../config/whatsappConfig';

export const setupGracefulShutdown = (server: Server) => {
    const shutdown = async (signal: string) => {
        console.log(`${signal} recebido: fechando o servidor HTTP.`);
        await disconnectWhatsAppClient(); // Desconecta o cliente WhatsApp
        server.close(() => {
            console.log('Servidor HTTP fechado.');
            process.exit(0);
        });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
};