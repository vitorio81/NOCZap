"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskController = void 0;
const Task_1 = require("../model/Task");
const zod_1 = require("zod");
const HttpError_1 = require("../../errors/HttpError");
const StoreRequestSchema = zod_1.z.object({
    title: zod_1.z.string(),
    description: zod_1.z.string(),
    status: zod_1.z.enum(["waiting", "in progress", "completed"]),
    priority: zod_1.z.enum(["low", "medium", "high"]),
});
const UpdateRequestSchema = zod_1.z.object({
    title: zod_1.z.string().optional(),
    description: zod_1.z.string().optional(),
    status: zod_1.z.enum(["waiting", "in progress", "completed"]).optional(),
    priority: zod_1.z.enum(["low", "medium", "high"]).optional(),
});
class TaskController {
    constructor() {
        //GET /api/tasks
        this.index = (req, res) => {
            const tasks = Task_1.Task.findAll();
            return res.json(tasks);
        };
        this.store = (req, res) => {
            //POST /api/tasks
            const parseBody = StoreRequestSchema.parse(req.body);
            const newTask = Task_1.Task.create(parseBody);
            res.status(201).json(newTask);
        };
        this.show = (req, res) => {
            //GET /api/tasks/:id
            const { id } = req.params;
            const task = Task_1.Task.findById(+id);
            if (!task)
                throw new HttpError_1.HttpError(404, "Task not found");
            return res.status(201).json(task);
        };
        this.update = (req, res) => {
            //PUT /api/tasks/:id
            const { id } = req.params;
            const task = UpdateRequestSchema.parse(req.body);
            const updatedTask = Task_1.Task.update(+id, task);
            if (!updatedTask)
                throw new HttpError_1.HttpError(404, "Task not found");
            return res.status(200).json(updatedTask);
        };
        this.delete = (req, res) => {
            //DELETE /api/tasks/:id
            const { id } = req.params;
            const deletedTask = Task_1.Task.delete(+id);
            if (!deletedTask)
                throw new HttpError_1.HttpError(404, "Task not found");
            res.json(deletedTask);
        };
    }
}
exports.TaskController = TaskController;
