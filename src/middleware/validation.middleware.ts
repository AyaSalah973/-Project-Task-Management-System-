import { Request, Response, NextFunction } from 'express';
import { z, ZodTypeAny } from 'zod';

export const validate = (schema: ZodTypeAny) => {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {

    try {

      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      next();
      return;

    } catch (error) {

      if (error instanceof z.ZodError) {

        res.status(400).json({
          success: false,
          errors: error.issues.map(issue => ({
            field: issue.path.join('.'),
            message: issue.message,
          })),
        });

        return;
      }

      next(error);
      return;
    }
  };
};