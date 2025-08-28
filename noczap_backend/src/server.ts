import setupApp from "./app"; 
import { config } from "./config/env";
import { initializeWhatsAppClient } from "./config/whatsappConfig"; 
import { setupWhatsAppListeners } from "./middlewares/whatsappUtils"; 
import { setupGracefulShutdown } from "./middlewares/shutdowHandler"; 

const startApplication = async () => {
  try {
    console.log("Iniciando aplicação...");

    // 1. Inicializar o cliente WhatsApp e configurar os listeners
    //console.log("Inicializando cliente WhatsApp...");
    //await initializeWhatsAppClient();
    //await setupWhatsAppListeners();
   // console.log("Cliente WhatsApp e listeners configurados.");

    // 2. Configurar o aplicativo Express
    console.log("Configurando Express...");
    const app = setupApp();

    // 3. Iniciar o servidor Express
    const server = app.listen(config.port, () => {
      console.log(`Servidor está rodando em http://localhost:${config.port}`);
    });

    setupGracefulShutdown(server);
  } catch (error) {
    console.error("Falha crítica ao iniciar a aplicação:", error);
    process.exit(1); 
  }
};

startApplication();
