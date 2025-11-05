import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { User } from './user.model';
import { UsersService } from './users.service';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { AuthGuard } from '../common/guards/auth.guard';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  findAll(): User[] {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args('id', { type: () => ID }) id: string): User {
    return this.usersService.findOne(id);
  }

  @Mutation(() => User)
  @UseGuards(AuthGuard)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput): User {
    return this.usersService.createUser(createUserInput);
  }

  @Mutation(() => User)
  @UseGuards(AuthGuard)
  updateUser(@Args('updateUserInput') updateUserInput: UpdateUserInput): User {
    return this.usersService.updateUser(updateUserInput);
  }

  @Mutation(() => User)
  @UseGuards(AuthGuard)
  removeUser(@Args('id', { type: () => ID }) id: string): User {
    return this.usersService.removeUser(id);
  }
}
