import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Request } from 'express';
import { IsAuthenticatedGuard } from './guards/is-authenticated.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(
    @Body() body: { email: string; password: string },
    @Req() req: Request,
  ) {
    const user = await this.authService.validateUser(body.email, body.password);

    req.session.userId = user.id;
    req.session.role = user.role;

    return {
      message: 'Logged in successfully',
    };
  }

  @Post('logout')
  @UseGuards(IsAuthenticatedGuard)
  logout(@Req() req: Request) {
    req.session.destroy(() => {});
    return { message: 'Logged out successfully' };
  }
}
