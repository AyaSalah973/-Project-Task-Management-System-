import { Request, Response, NextFunction } from 'express';
import { ProjectService } from './project.service';
import { ApiResponse } from '../../utils/response';
import { ApiError } from '../../utils/ApiError';
import { ProjectStatus } from './project.model';

export class ProjectController {
  private service = new ProjectService();


  // Create a new project 
  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {

      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }

      const project = await this.service.create(
        req.user,
        req.body
      );

      res
        .status(201)
        .json(
          new ApiResponse(
            true,
            project,
            'Project created successfully'
          )
        );

    } catch (err) {
      next(err);
    }
  };

  /**
 * Fetch all projects with filter + pagination + sorting
 */
getAll = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.user) {
      throw new ApiError(401, 'Unauthorized');
    }

    const status = req.query.status as ProjectStatus | undefined;
    const page = parseInt(req.query.page as string, 10) || 1;
    const limit = parseInt(req.query.limit as string, 10) || 10;
    const sortBy = (req.query.sortBy as string) || 'createdAt';
    const order = (req.query.order as 'ASC' | 'DESC') || 'DESC';

    const result = await this.service.findAll(
      req.user,
      status ? { status } : undefined,
      page,
      limit,
      sortBy,
      order
    );

    res.json(
      new ApiResponse(
        true,
        result,
        'Projects fetched successfully'
      )
    );
  } catch (err) {
    next(err);
  }
};

  /**
   * Fetch a single project
   */
  getOne = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    try {

      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }


      const projectId =
        this.getParamId(req.params.id);


      const project =
        await this.service.findOne(
          projectId,
          req.user
        );


      res.json(
        new ApiResponse(
          true,
          project,
          'Project fetched successfully'
        )
      );


    } catch (err) {
      next(err);
    }
  };

  /**
   * Update a project
   */
  update = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    try {

      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }


      const projectId =
        this.getParamId(req.params.id);


      const project =
        await this.service.update(
          projectId,
          req.user,
          req.body
        );


      res.json(
        new ApiResponse(
          true,
          project,
          'Project updated successfully'
        )
      );


    } catch (err) {
      next(err);
    }
  };

  /**
   * Delete a project
   */
  delete = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    try {

      if (!req.user) {
        throw new ApiError(401, 'Unauthorized');
      }


      const projectId =
        this.getParamId(req.params.id);


      await this.service.delete(
        projectId,
        req.user
      );


      res.status(204).send();


    } catch (err) {
      next(err);
    }
  };

  /**
   * Ensure that the id parameter is a string
   */
  private getParamId(
    param: string | string[] | undefined
  ): string {

    if (!param) {
      throw new ApiError(
        400,
        'Missing ID parameter'
      );
    }


    if (Array.isArray(param)) {

      if (param.length === 0) {
        throw new ApiError(
          400,
          'ID parameter cannot be empty'
        );
      }

      return param[0];
    }


    return param;
  }

}