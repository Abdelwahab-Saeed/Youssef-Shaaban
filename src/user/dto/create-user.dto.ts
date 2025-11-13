import { IsEmail, IsNotEmpty, Max, MaxLength, MinLength } from "class-validator";
export class CreateUserDto {
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(30)
    firstname: string;

    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(30)
    lastname: string;

    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(20)
    username: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(50)
    password: string;

}