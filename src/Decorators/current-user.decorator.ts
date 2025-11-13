import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { JwtPayloadType } from "src/auth/types/types";

export const CurrentUser =  createParamDecorator(
    (data, context: ExecutionContext ) => {
        const req = context.switchToHttp().getRequest();
        const user: JwtPayloadType = req['user'];
        return user;
    }
) 