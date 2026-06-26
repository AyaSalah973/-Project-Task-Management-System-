import { AppDataSource } from '../../config/database';
import { Project, ProjectStatus } from './project.model';
import { User } from '../users/user.model';
import { ApiError } from '../../utils/ApiError';
import { CreateProjectInput, UpdateProjectInput } from './project.types';
import { UserRole } from '../users/user.model';

export class ProjectService {
  private projectRepo = AppDataSource.getRepository(Project);

  async create(user: User, input: CreateProjectInput): Promise<Project> {
    const project = this.projectRepo.create({
      ...input,
      user,
      userId: user.id,
    });
    return await this.projectRepo.save(project);
  }

  async findAll(
    user: User,
    filters?: { status?: ProjectStatus },
    page = 1,
    limit = 10,
    sortBy: string = 'createdAt',
    order: 'ASC' | 'DESC' = 'DESC'
  ) {
    const validSortColumns = ['createdAt', 'title', 'status', 'updatedAt'];
    if (!validSortColumns.includes(sortBy)) {
      sortBy = 'createdAt';
    }

    const query = this.projectRepo.createQueryBuilder('project');

    if (user.role !== UserRole.ADMIN) {
      query.where('project.userId = :userId', { userId: user.id });
    }

    query.skip((page - 1) * limit)
      .take(limit)
      .orderBy(`project.${sortBy}`, order);

    if (filters?.status) {
      query.andWhere('project.status = :status', { status: filters.status });
    }

    const [projects, total] = await query.getManyAndCount();
    return { projects, total, page, limit };
  }

  async findOne(id: string, user: User): Promise<Project> {
    const whereCondition: any = { id };

    if (user.role !== UserRole.ADMIN) {
      whereCondition.userId = user.id;
    }

    const project = await this.projectRepo.findOne({ where: whereCondition });
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }
    return project;
  }

  async update(id: string, user: User, input: UpdateProjectInput): Promise<Project> {
    const project = await this.findOne(id, user); 
    Object.assign(project, input);
    return await this.projectRepo.save(project);
  }

  async delete(id: string, user: User): Promise<void> {
    const project = await this.findOne(id, user); 
    await this.projectRepo.remove(project);
  }
}