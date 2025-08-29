import {
  Body,
  Controller,
  Post,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { signUp } from './dto';
import { signIn } from './dto/signin.dto';
@Controller('Auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // Register
 
  @Post('signup')
  async signup(@Body() dto: signUp) {
    console.log({
      dto,
    });
    return await this.authService.signup(dto);
  }

  // Login
  @Post('signin')
  signin(@Body() dto: signIn) {
    return this.authService.signin(dto);
  }



}
