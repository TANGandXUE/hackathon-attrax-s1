import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

/**
 * Users service — MVP scaffold.
 *
 * Backed by an in-memory store. PostgreSQL persistence via TypeORM is on
 * the v0.2 milestone of ROADMAP.md.
 */
@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      email: 'demo@clouddream.engine',
      name: 'Demo User',
      createdAt: new Date(),
    },
  ];

  findAll(): User[] {
    return this.users;
  }

  findOne(id: string): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }
}
