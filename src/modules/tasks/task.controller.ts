import { Request, Response, NextFunction } from 'express';
import { TaskService } from './task.service';
import { ApiResponse } from '../../utils/response';
import { ApiError } from '../../utils/ApiError';
import { TaskFilter } from './task.types';
import { getParamId } from '../../utils/params';

export class TaskController {
  private service = new TaskService();

  /**
   * Create a task under a project
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const projectId = getParamId(req.params.projectId);
      const task = await this.service.create(req.user, projectId, req.body);

      res.status(201).json(new ApiResponse(true, task, 'Task created successfully'));
    } catch (err) {
      next(err);
    }
  };

  /**
   * Fetch all tasks with filtering and pagination
   */
  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const projectId = getParamId(req.params.projectId);
      const page = parseInt(req.query.page as string, 10) || 1;
      const limit = parseInt(req.query.limit as string, 10) || 10;

      const filters: TaskFilter = {};
      if (req.query.status) filters.status = req.query.status as any;
      if (req.query.priority) filters.priority = req.query.priority as any;

      const result = await this.service.findAll(
        req.user,
        projectId,
        filters,
        page,
        limit
      );

      res.json(new ApiResponse(true, result, 'Tasks fetched successfully'));
    } catch (err) {
      next(err);
    }
  };

  /**
   * Fetch a single task
   */
  getOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const projectId = getParamId(req.params.projectId);
      const taskId = getParamId(req.params.taskId);

      const task = await this.service.findOne(req.user, projectId, taskId);

      res.json(new ApiResponse(true, task, 'Task fetched successfully'));
    } catch (err) {
      next(err);
    }
  };

  /**
   * Update a task
   */
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const projectId = getParamId(req.params.projectId);
      const taskId = getParamId(req.params.taskId);

      const task = await this.service.update(req.user, projectId, taskId, req.body);

      res.json(new ApiResponse(true, task, 'Task updated successfully'));
    } catch (err) {
      next(err);
    }
  };

  /**
   * Delete a task
   */
  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const projectId = getParamId(req.params.projectId);
      const taskId = getParamId(req.params.taskId);

      await this.service.delete(req.user, projectId, taskId);

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}