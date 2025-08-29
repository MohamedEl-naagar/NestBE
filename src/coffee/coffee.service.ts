import {
  Inject,
  Injectable,
} from '@nestjs/common';
import { CoffeeRepository } from './coffee.repository';

@Injectable()
export class CoffeeService {
  constructor(
    @Inject('CoffeeRepository')
    private readonly coffeeRepo: CoffeeRepository,
  ) {}


  async getAllCoffees(){
    return await this.coffeeRepo.findAll()
  }
}
