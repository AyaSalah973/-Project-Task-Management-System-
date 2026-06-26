import { AppDataSource } from '../../config/database';
import { Task, TaskStatus, TaskPriority } from './task.model';
import { Project } from '../projects/project.model';
import { User } from '../users/user.model';
import { ApiError } from '../../utils/ApiError';
import { CreateTaskInput, UpdateTaskInput, TaskFilter } from './task.types';

export class TaskService {
  private taskRepo = AppDataSource.getRepository(Task);
  private projectRepo = AppDataSource.getRepository(Project);

async create(user: User, projectId: string, input: CreateTaskInput): Promise<Task> {
  const project = await this.projectRepo.findOne({ where: { id: projectId, userId: user.id } });
  if (!project) {
    throw new ApiError(404, 'Project not found or not owned');
  }

  let dueDate: Date | undefined;
  if (input.dueDate) {
    const date = new Date(input.dueDate);
    if (isNaN(date.getTime())) {
      throw new ApiError(400, 'Invalid due date format');
    }
    dueDate = date;
  }

  const task = this.taskRepo.create({
    ...input,
    dueDate,
    project,
    projectId,
  });

  return await this.taskRepo.save(task);
}

  /**
   * Fetch all tasks for a specific project with filtering and pagination
   */
  async findAll(
    user: User,
    projectId: string,
    filters?: TaskFilter,
    page = 1,
    limit = 10
  ) {
    const query = this.taskRepo
      .createQueryBuilder('task')
      .innerJoin('task.project', 'project', 'project.userId = :userId', {
        userId: user.id,
      })
      .where('task.projectId = :projectId', { projectId })
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy('task.createdAt', 'DESC');

    if (filters?.status) {
      query.andWhere('task.status = :status', { status: filters.status });
    }
    if (filters?.priority) {
      query.andWhere('task.priority = :priority', { priority: filters.priority });
    }

    const [tasks, total] = await query.getManyAndCount();
    return { tasks, total, page, limit };
  }

  /**
   * Fetch a single task by its ID
   */
  async findOne(user: User, projectId: string, taskId: string): Promise<Task> {
    const task = await this.taskRepo
      .createQueryBuilder('task')
      .innerJoin('task.project', 'project', 'project.userId = :userId', {
        userId: user.id,
      })
      .where('task.id = :taskId AND task.projectId = :projectId', {
        taskId,
        projectId,
      })
      .getOne();

    if (!task) {
      throw new ApiError(404, 'Task not found');
    }
    return task;
  }

  /**
   * Update a task
   */
  async update(
    user: User,
    projectId: string,
    taskId: string,
    input: UpdateTaskInput
  ): Promise<Task> {
    const task = await this.findOne(user, projectId, taskId);

    let dueDate = input.dueDate;
    if (dueDate && typeof dueDate === 'string') {
      dueDate = new Date(dueDate);
    }
    if (input.title !== undefined) task.title = input.title;
    if (input.description !== undefined) task.description = input.description;
    if (input.status !== undefined) task.status = input.status;
    if (input.priority !== undefined) task.priority = input.priority;
    if (dueDate !== undefined) task.dueDate = dueDate;

    return await this.taskRepo.save(task);
  }

  /**
   * Delete a task
   */
  async delete(user: User, projectId: string, taskId: string): Promise<void> {
    const task = await this.findOne(user, projectId, taskId);
    await this.taskRepo.remove(task);
  }
}