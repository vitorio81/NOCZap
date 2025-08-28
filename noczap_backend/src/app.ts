// src/app.ts
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { routerTask } from "./router/routerTask";
import { routerUser } from "./router/routerUser";
import { errorHandler } from "./middlewares/error-handler";
import { routerLogin } from "./router/routerLogin";
import { routerWhatsApp } from "./router/routerWhatsapp";
import { authToken } from "./middlewares/authToken";
import { authAdmin } from "./middlewares/authAdmin";
import { routerAdmin } from "./router/routerAdmin";


const setupApp = () => {
  const app = express();

  app.use(cors());
  app.use(bodyParser.json());

  // Rotas da API
  app.use("/api", routerLogin);
  app.use("/api", authToken,routerTask);
  app.use("/api", authAdmin,routerUser);
  app.use("/api", authAdmin,routerAdmin);
  app.use("/api", authToken,routerWhatsApp);

  // Endpoint raiz para testes
  app.get("/", (req, res) => {
    res.send("API está funcionando!");
  });

  app.use(errorHandler);



  return app;
};

export default setupApp;
