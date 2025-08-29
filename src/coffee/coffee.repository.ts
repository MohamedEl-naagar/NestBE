import { Coffee } from './schema/coffee.schma';

export interface CoffeeRepository {
  findAll(): Promise<Coffee[]>;
}
