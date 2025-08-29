import { Prop, Schema } from '@nestjs/mongoose';
import {
  IsNumber,
  IsString,
} from 'class-validator';

@Schema()
export class createCoffeeDto {
  @IsString()
  name: string;
  @Prop({ required: true })
  sugar: number;
}
