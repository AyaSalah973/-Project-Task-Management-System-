import { AppDataSource } from '../../config/database';
import { User } from '../users/user.model';
import { hashPassword, comparePassword } from '../../utils/bcrypt';
import { generateToken } from '../../utils/jwt';
import { ApiError } from '../../utils/ApiError';
import { RegisterInput, LoginInput, AuthResponse } from './auth.types';

export class AuthService {
  private userRepo = AppDataSource.getRepository(User);

  async register(input: RegisterInput): Promise<AuthResponse> {
    const existing = await this.userRepo.findOne({ where: { email: input.email } });
    if (existing) {
      throw new ApiError(409, 'Email already registered');
    }
    const hashed = await hashPassword(input.password);
    const user = this.userRepo.create({
      ...input,
      password: hashed,
    });
    await this.userRepo.save(user);

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async login(input: LoginInput): Promise<AuthResponse> {
    const user = await this.userRepo.findOne({ where: { email: input.email } });
    if (!user) {
      throw new ApiError(401, 'Invalid credentials');
    }
    const match = await comparePassword(input.password, user.password);
    if (!match) {
      throw new ApiError(401, 'Invalid credentials');
    }
    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}