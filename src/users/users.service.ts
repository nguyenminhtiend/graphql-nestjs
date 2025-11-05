import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
  private users: Map<string, User> = new Map();
  private currentId = 1;

  constructor() {
    // Seed with some initial data
    this.createUser({
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
    });
    this.createUser({
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 25,
    });
  }

  findAll(): User[] {
    return Array.from(this.users.values());
  }

  findOne(id: string): User {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  createUser(createUserInput: CreateUserInput): User {
    const id = String(this.currentId++);
    const user: User = {
      id,
      ...createUserInput,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  updateUser(updateUserInput: UpdateUserInput): User {
    const user = this.findOne(updateUserInput.id);

    const updatedUser: User = {
      ...user,
      ...Object.fromEntries(
        Object.entries(updateUserInput).filter(([, v]) => v !== undefined),
      ),
    };

    this.users.set(updateUserInput.id, updatedUser);
    return updatedUser;
  }

  removeUser(id: string): User {
    const user = this.findOne(id);
    this.users.delete(id);
    return user;
  }
}
