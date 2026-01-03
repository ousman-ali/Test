import { Controller, Post, Get, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  createUser(@Body('email') email: string, @Body('password') password: string) {
    return this.usersService.create(email, password);
  }

  @Get()
  getUsers() {
    return this.usersService.findAll();
  }
}
