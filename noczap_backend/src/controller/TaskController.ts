import type { Handler } from "express";
import { Task } from "../model/Task";
import { z } from "zod";
import { HttpError } from "../errors/HttpError";

const StoreRequestSchema = z.object({
  title: z.string(),
  description: z.string(),
  status: z.enum(["waiting", "in progress", "completed"]), 
  priority: z.enum(["low", "medium", "high"]),
});

const UpdateRequestSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  status: z.enum(["waiting", "in progress", "completed"]).optional(),
  priority: z.enum(["low", "medium", "high"]).optional(),
})

export class TaskController {
  //GET /api/tasks
  index: Handler = (req, res) => {
    const tasks = Task.findAll();
    return res.json(tasks);
  };

  store: Handler = (req, res) => {
    //POST /api/tasks
    const parseBody = StoreRequestSchema.parse(req.body);
    const newTask = Task.create(parseBody);
    res.status(201).json(newTask);
  };

  show : Handler = (req, res) => {
    //GET /api/tasks/:id
    const { id } = req.params;
    const task = Task.findById(+id);
    if (!task) throw new HttpError(404, "Task not found");
    return res.status(201).json(task);
  }

  update: Handler = (req, res) => {
    //PUT /api/tasks/:id
    const { id } = req.params;
    const task = UpdateRequestSchema.parse(req.body);
    const updatedTask = Task.update(+id, task);
    if (!updatedTask) throw new HttpError(404, "Task not found");
    return res.status(200).json(updatedTask);
  };

  delete: Handler = (req, res) => {
    //DELETE /api/tasks/:id
    const { id } = req.params;
    const deletedTask = Task.delete(+id);
    if (!deletedTask) throw new HttpError(404, "Task not found");
    res.json(deletedTask);
  }
}
