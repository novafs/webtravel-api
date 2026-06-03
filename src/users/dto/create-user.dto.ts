import { IsEmail, IsNotEmpty, IsOptional, MinLength } from "class-validator";

export class CreateUserDto {
    @MinLength(3)
    name: string;
    
    @IsEmail()
    email: string;
    
    @IsNotEmpty()
    phone: string;
    
    @MinLength(8)
    password: string;

    @IsOptional()
    roleId: number;
}
