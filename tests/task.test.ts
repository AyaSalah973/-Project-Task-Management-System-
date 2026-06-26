import request from 'supertest';
import app from '../src/app';
import './setup';

describe('Tasks Endpoints', () => {
  let authToken: string;
  let projectId: string;
  let taskId: string;

  beforeAll(async () => {
    // Register and login
    await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Task Tester',
        email: 'task@example.com',
        password: 'password123',
      });

    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'task@example.com',
        password: 'password123',
      });

    authToken = loginRes.body.data.token;

    // Create a project to associate tasks with
    const projectRes = await request(app)
      .post('/api/projects')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Task Test Project',
        description: 'Project for task tests',
      });

    projectId = projectRes.body.data.id;
  });

  it('should create a new task under project', async () => {
    const res = await request(app)
      .post(`/api/projects/${projectId}/tasks`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Test Task',
        description: 'Task description',
        status: 'pending',
        priority: 'high',
        dueDate: new Date('2026-07-01').toISOString(), 
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty('id');
    expect(res.body.data.title).toBe('Test Task');
    expect(res.body.data.projectId).toBe(projectId);
    taskId = res.body.data.id;
  });

});