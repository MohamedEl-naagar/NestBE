import {
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { signUp } from './dto';
import * as argon from 'argon2';
import { signIn } from './dto/signin.dto';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async signup(dto: signUp) {
    // generate the password hash
    const hash = await argon.hash(dto.password);
    // save the new user in the db
    const user = await this.prisma.user.create({
      data: {
        password: hash,
        email: dto.email,
      },
      select: { id: true, email: true },
    });

    // return the saved user
    return { user };
  }

  async signin(dto: signIn) {
    const user =
      await this.prisma.user.findUnique({
        where: {
          email: dto.email,
        },
      });

    if (!user) {
      throw new ForbiddenException(
        'Email Not Found',
      );
    }

    const match = await argon.verify(
      user.password,
      dto.password,
    );
    if (!match) {
      throw new ForbiddenException(
        'Credentials are incorrect',
      );
    }

    return this.signToken(user.id, user.email);
  }

  async signToken(
    userId: number,
    email: string,
  ): Promise<{ access_token: string }> {
    const payload = { sub: userId, email };

    const token = await this.jwt.signAsync(
      payload,
      {
        expiresIn: '100m',
        secret:
          this.config.get<string>('JWT_SECRET'),
      },
    );
    return { access_token: token };
  }
}
