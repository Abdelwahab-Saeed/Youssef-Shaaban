import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class UploadService{
    constructor(private readonly configService: ConfigService) {}

    getRelativePath(file: Express.Multer.File): string {
        return file ? `uploads/${file.destination.split('/').pop()}/${file.fieldname}`: ''
    }

    getFileUrl(file: Express.Multer.File): string{
        return file ? `http://localhost:${this.configService.get<string>('PORT')}/uploads/${file.destination.split('/').pop()}/${file.fieldname}`: ''
    }
}