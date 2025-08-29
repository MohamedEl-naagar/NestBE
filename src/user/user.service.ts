// user.service.ts
import { Injectable, Inject } from '@nestjs/common';
import { UserRepository } from './user.repository';

@Injectable()
export class UserService {
  constructor(
    @Inject('UserRepository') private readonly userRepo: UserRepository,
  ) {}

  async getAllUsers() {
    return this.userRepo.findAll();
  }
}
