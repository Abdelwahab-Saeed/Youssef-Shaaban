    import { IsEmail, IsNotEmpty, ValidateIf } from "class-validator";

    export class UserSignInDto {
        @ValidateIf(o => !o.username)
        @IsNotEmpty()
        @IsEmail()
        email?: string;

        @ValidateIf(o => !o.email)
        @IsNotEmpty()
        username?: string;

        @IsNotEmpty()
        password: string;
    }