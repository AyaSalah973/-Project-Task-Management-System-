import { z } from 'zod';
import { ProjectStatus } from './project.model';

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title required'),
    description: z.string().optional(),
    status: z.enum([ProjectStatus.ACTIVE, ProjectStatus.INACTIVE, ProjectStatus.ARCHIVED]).optional(),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    title: z.string().min(3).optional(),
    description: z.string().optional(),
    status: z.enum([ProjectStatus.ACTIVE, ProjectStatus.INACTIVE, ProjectStatus.ARCHIVED]).optional(),
  }),
  params: z.object({
    id: z.string().uuid('Invalid project id'),
  }),
});

export const projectIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid project id'),
  }),
});