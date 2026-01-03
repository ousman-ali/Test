import { Controller, Post, Get, Body, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { UsersService } from './users.service';
import { IsAuthenticatedGuard } from '../auth/guards/is-authenticated.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from './role.enum';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  createUser(@Body('email') email: string, @Body('password') password: string) {
    return this.usersService.create(email, password);
  }

  @Get()
  @UseGuards(IsAuthenticatedGuard, RolesGuard)
  @Roles(Role.ADMIN)
  getUsers() {
    return this.usersService.findAll();
  }

  @Get('role/:role')
  @UseGuards(IsAuthenticatedGuard, RolesGuard)
  @Roles(Role.ADMIN)
  getUsersByRole(@Req() req: Request) {
    const role = req.params.role as Role;
    return this.usersService.findByRole(role);
  }

  @Get('me')
  @UseGuards(IsAuthenticatedGuard)
  async me(@Req() req: Request) {
    const userId = req.session.userId!;
    return this.usersService.findById(userId);
  }
}
