import { z } from 'zod';
import { TaskStatus, TaskPriority } from './task.model';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().optional(),
    status: z.enum([TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.DONE]).optional(),
    priority: z.enum([TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH]).optional(),
    dueDate: z.string().datetime().optional(),
  }),
  params: z.object({
    projectId: z.string().uuid(),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(3).optional(),
    description: z.string().optional(),
    status: z.enum([TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.DONE]).optional(),
    priority: z.enum([TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH]).optional(),
    dueDate: z.string().datetime().optional(),
  }),
  params: z.object({
    projectId: z.string().uuid(),
    taskId: z.string().uuid(),
  }),
});

export const taskIdParamSchema = z.object({
  params: z.object({
    projectId: z.string().uuid(),
    taskId: z.string().uuid(),
  }),
});

export const queryFilterSchema = z.object({
  query: z.object({
    status: z.enum([TaskStatus.PENDING, TaskStatus.IN_PROGRESS, TaskStatus.DONE]).optional(),
    priority: z.enum([TaskPriority.LOW, TaskPriority.MEDIUM, TaskPriority.HIGH]).optional(),
    page: z.string().regex(/^\d+$/).optional().transform(Number),
    limit: z.string().regex(/^\d+$/).optional().transform(Number),
  }),
});