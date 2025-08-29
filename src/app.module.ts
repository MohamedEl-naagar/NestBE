import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { CoffeeModule } from './coffee/coffee.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://localhost:27017/mydatabase',
    ),
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UserModule,
    CoffeeModule,
  ],
  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
