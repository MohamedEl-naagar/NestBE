// user.repository.ts
import { User } from '@prisma/client';

export interface UserRepository {
  findAll(): Promise<User[]>;
}
