import { User } from "src/user/entities/user.entity";

export class SignupResponseDto {
    firstname: string;
    lastname: string;
    username: string;
    email: string;
    role: string;
    isActive: boolean;
    imageUrl: string;
    constructor(user: User) {
        this.firstname = user.firstname;
        this.lastname = user.lastname;
        this.username = user.username;
        this.email = user.email;
        this.role = user.role;
        this.isActive = user.isActive;
        this.imageUrl = user.profileImageUrl;
    }
}