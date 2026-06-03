import {
  IsEmail,
  IsNotEmpty,
  MinLength,
  IsPhoneNumber,
  IsMobilePhone,
} from 'class-validator';

export class RegisterDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsMobilePhone()
  phone: string;

  @MinLength(8)
  password: string;
}