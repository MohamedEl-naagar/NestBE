import {
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class signIn {
  @IsNotEmpty()
  @IsString()
  email : string;

  @IsNotEmpty()
  password: string;
}
