import { Task, TaskDocument, TaskStatus } from '../schemas/task.schema';
import { Model } from 'mongoose';
export declare class TasksService {
    private taskModel;
    constructor(taskModel: Model<TaskDocument>);
    findAll(): Promise<Task[]>;
    create(title: string, description: string): Promise<Task>;
    updateStatus(id: string, status: TaskStatus): Promise<Task>;
    findOne(id: string): Promise<Task | null>;
}
