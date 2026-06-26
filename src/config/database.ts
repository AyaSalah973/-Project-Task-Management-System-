import 'dotenv/config';

import { DataSource } from 'typeorm';
import { config } from './env';
import { User } from '../modules/users/user.model';
import { Project } from '../modules/projects/project.model';
import { Task } from '../modules/tasks/task.model';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: config.db.host,
  port: config.db.port,
  username: config.db.user,
  password: config.db.password,
  database: config.db.name,

  synchronize: false,

  logging: config.nodeEnv === 'development',

  entities: [
    User,
    Project,
    Task
  ],

  migrations: [
    'dist/migrations/*.js'
  ],
});