import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CoffeeSchema } from './schema/coffee.schma';
import { CoffeeService } from './coffee.service';
import { MongoCoffeeRepository } from './coffee.repository.impl';
import { CoffeeController } from './coffee.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Coffee', schema: CoffeeSchema },
    ]),
  ],
  providers: [
    CoffeeService,
    {
      provide: 'CoffeeRepository',
      useClass: MongoCoffeeRepository,
    },
  ],
  controllers: [CoffeeController],
})
export class CoffeeModule {}
