import { ProjectStatus } from './project.model';

export interface CreateProjectInput {
  title: string;
  description?: string;
  status?: ProjectStatus;
}

export interface UpdateProjectInput {
  title?: string;
  description?: string;
  status?: ProjectStatus;
}