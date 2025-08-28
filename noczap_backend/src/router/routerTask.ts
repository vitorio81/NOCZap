import { Router } from "express";
import { TaskController } from "../controller/TaskController";

const routerTask = Router();
const taskController = new TaskController();

routerTask.get("/tasks", taskController.index);
routerTask.post("/tasks", taskController.store);
routerTask.get("/tasks/:id", taskController.show);
routerTask.put("/tasks/:id", taskController.update);
routerTask.delete("/tasks/:id", taskController.delete);

export { routerTask };