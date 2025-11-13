import { Body, Controller, FileTypeValidator, Get, HttpCode, HttpStatus, MaxFileSizeValidator, ParseFilePipe, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupResponseDto } from './dto/signup-response.dto';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserSignUpDto } from './dto/user-signup.dto';
import { UserSignInDto } from './dto/user-signin.dto';
import { UserSignInResponseDto } from './dto/signin-response.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerConfig } from 'src/config/multer.config';
import { UploadService } from 'src/upload/upload.service';
import { AuthGuard } from './Guards/auth.guard';
import { CurrentUser } from 'src/Decorators/current-user.decorator';
import { JwtPayloadType } from 'src/auth/types/types';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly uploadService: UploadService
  ) {}

  @Post('signup')
  @HttpCode(HttpStatus.CREATED)
  @ApiTags('Auth')
  @ApiResponse({ status: 201, description: 'User successfully registered.', type: SignupResponseDto })
  @UseInterceptors(FileInterceptor('image', multerConfig('profile-images')))  
  signup(
          @Body() userSignUpDto: UserSignUpDto, 
          @UploadedFile() image: Express.Multer.File
        ): Promise<SignupResponseDto | any> {
        const profileImage =  this.uploadService.getRelativePath(image);
        const profileImageUrl = this.uploadService.getFileUrl(image); 
    return this.authService.signUp(userSignUpDto, profileImage, profileImageUrl);
  }

  @Post('signin')
  @HttpCode(HttpStatus.OK)
  @ApiTags('Auth')
  @ApiResponse({ status: 200, description: 'User successfully signed in.', type: UserSignInResponseDto })
  signin(@Body() userSignInDto: UserSignInDto): Promise<UserSignInResponseDto> {
    return this.authService.signin(userSignInDto);
  }

  @Get('getme')
  @UseGuards(AuthGuard)
  getMe(@CurrentUser() payload: JwtPayloadType) {
    return this.authService.getMe(payload.id);
  }
}
