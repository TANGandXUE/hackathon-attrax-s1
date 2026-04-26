import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

/**
 * Authentication service — MVP scaffold.
 *
 * The current implementation validates credentials against an in-memory demo
 * user. Real JWT signing & user repository integration is tracked in the
 * v0.2 milestone of ROADMAP.md.
 */
@Injectable()
export class AuthService {
  private readonly demoUser = {
    email: 'demo@clouddream.engine',
    password: 'demo1234',
    name: 'Demo User',
  };

  async login(dto: LoginDto) {
    if (
      dto.email !== this.demoUser.email ||
      dto.password !== this.demoUser.password
    ) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // TODO(v0.2): replace with @nestjs/jwt signed token.
    return {
      access_token: 'demo-access-token',
      token_type: 'Bearer',
      expires_in: 7 * 24 * 60 * 60,
      user: {
        email: this.demoUser.email,
        name: this.demoUser.name,
      },
    };
  }
}
