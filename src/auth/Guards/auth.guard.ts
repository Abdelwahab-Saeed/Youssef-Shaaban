import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { JwtPayloadType } from "../types/types";


@Injectable()
    export class AuthGuard implements CanActivate {
        constructor (
            private readonly configService: ConfigService,
            private readonly jwtService: JwtService
        ) {

        }

    async canActivate(context: ExecutionContext) {
        const req: Request = context.switchToHttp().getRequest();

        const [type, token] = req.headers.authorization?.split(" ") ?? [];

        if(token && type == 'Bearer') {
            try {
                const payload: JwtPayloadType = await this.jwtService.verifyAsync(
                    token,
                    {
                        secret: this.configService.get<string>('JWT_Secret')
                    }
                );

                req['user'] = payload;

            } catch (error) {
                throw new UnauthorizedException('Access denied, Invalid token!');
            }

        } else {
            throw new UnauthorizedException('Access denied, No token provided!')
        }
        return true;
    }

}