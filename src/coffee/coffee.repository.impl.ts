import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { Coffee } from './schema/coffee.schma';
import { CoffeeRepository } from './coffee.repository';

@Injectable()
export class MongoCoffeeRepository
  implements CoffeeRepository
{
  constructor(
    @InjectModel('Coffee')
    private readonly coffeeModel: Model<Coffee>,
  ) {}

  async findAll(): Promise<Coffee[]> {
    return await this.coffeeModel.find().exec();
  }
}
