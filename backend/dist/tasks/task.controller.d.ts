import { TasksService } from './task.service';
import { TaskStatus } from '../schemas/task.schema';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    findAll(): Promise<import("../schemas/task.schema").Task[]>;
    findOne(id: string): Promise<import("../schemas/task.schema").Task>;
    create(body: {
        title: string;
        description: string;
    }): Promise<import("../schemas/task.schema").Task>;
    updateStatus(id: string, body: {
        status: TaskStatus;
    }): Promise<import("../schemas/task.schema").Task>;
}
