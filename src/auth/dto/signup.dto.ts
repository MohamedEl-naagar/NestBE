import {
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class signUp {
  @IsNotEmpty()
  @IsString()
  email : string;

  @IsNotEmpty()
  password: string;
}
