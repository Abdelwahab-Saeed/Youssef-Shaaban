import { BadRequestException } from "@nestjs/common";
import { diskStorage } from "multer";
import { extname } from "path";

export const multerConfig = (folder: string) => ({
    storage: diskStorage ({
        destination: `./uploads/${folder}`,
        filename: (req, file, cb) => {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
            const ext = extname(file.originalname);
            cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
        },
    }),
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image')) {
            cb(null, true);
        } else {
            cb(new BadRequestException('Not supported file format!'), false);
        }
    },
    limits: { fileSize: 1024 * 1024 * 5 }
});
