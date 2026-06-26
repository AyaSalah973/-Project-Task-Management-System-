import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { ApiError } from '../utils/ApiError';
import { User } from '../modules/users/user.model';
import { AppDataSource } from '../config/database';

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
  return next(
    new ApiError(401, 'Unauthorized: No token provided')
  );
}
  const token = authHeader.split(' ')[1];
  try {
  const decoded = verifyToken(token);

  const userRepo = AppDataSource.getRepository(User);

  const user = await userRepo.findOne({
    where: { id: decoded.id }
  });

  if (!user) {
    return next(
      new ApiError(401, 'Unauthorized: User not found')
    );
  }

  req.user = user;

  next();

} catch (err) {

  next(
    new ApiError(401, 'Invalid or expired token')
  );

}
};


export const roleMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ApiError(401, 'Unauthorized'));
    }
    if (!roles.includes(req.user.role)) {
      return next(new ApiError(403, 'Forbidden: Insufficient permissions'));
    }
    next();
  };
};