import { AppDataSource } from '../src/config/database';
import { User, UserRole } from '../src/modules/users/user.model';
import { hashPassword } from '../src/utils/bcrypt';

const seedUsers = async () => {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const admin = userRepo.create({
    name: 'Admin',
    email: 'admin@example.com',
    password: await hashPassword('admin123'),
    role: UserRole.ADMIN,
  });
  const member = userRepo.create({
    name: 'Member',
    email: 'member@example.com',
    password: await hashPassword('member123'),
    role: UserRole.MEMBER,
  });

  await userRepo.save([admin, member]);
  console.log('Seed completed');
  process.exit(0);
};

seedUsers().catch(console.error);