import { ConflictException, Injectable, InternalServerErrorException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt'; 
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { SignupResponseDto } from './dto/signup-response.dto';
import { UserSignUpDto } from './dto/user-signup.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { UserSignInResponseDto } from './dto/signin-response.dto';
import { JwtService } from '@nestjs/jwt';
import { JwtPayloadType } from './types/types';
@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private readonly jwtService: JwtService
    ){}
        async signUp(user: UserSignUpDto, profileImage, profileImageUrl): Promise<SignupResponseDto | any> {
        const existingUser = await this.userRepository
                                    .createQueryBuilder('user')
                                    .where('user.email = :email', { email: user.email })
                                    .orWhere('user.username = :username', { username: user.username })
                                    .getOne();
        if (existingUser) {
            throw new ConflictException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
        // Here you would typically save the user to the database
        const newUser = this.userRepository.create(user);
        const savedUser = await this.userRepository.save(newUser);
        const response: SignupResponseDto = new SignupResponseDto(savedUser);
        return response;
        // return {
        //     success: 'true',
        //     path: profileImage,
        //     url: profileImageUrl
        // };
      
    }

    async signin(user: UserSignInDto): Promise<UserSignInResponseDto> {
        const { username, password, email } = user;

        const existingUser = await this.userRepository
                                    .createQueryBuilder('user')
                                    .where('user.email = :email', { email })
                                    .orWhere('user.username = :username', { username })
                                    .getOne();
        if (!existingUser) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(password, existingUser.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const payload: JwtPayloadType = { id: existingUser.id, username: existingUser.username, email: existingUser.email, role: existingUser.role };
        const token = await this.generateJwtToken(payload);
        const response: UserSignInResponseDto = new UserSignInResponseDto(token);
        return response;
    }

    async getMe(id: number) {
       const user = await this.userRepository.findOne({ where: { id }})
        
        if (!user) throw new NotFoundException('User Not Found');

        user.password = '';
        return user;
    }

    private generateJwtToken(payload: JwtPayloadType): Promise<string> {
        return this.jwtService.signAsync(payload);
    }
}
