import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { diskStorage } from 'multer';
import { extname } from 'path';
import {
  CategoryThumbAcceptedFileTypes,
  CategoryThumbMaxFileSizeInMB,
  CategoryThumbUploadPath,
} from '../category.types';
import { InvalidCategoryThumbMimeException } from '../exceptions/InvalidCategoryThumbMime.exception';

export const CategoryThumbUploadMulterConfig: MulterOptions = {
  storage: diskStorage({
    destination: CategoryThumbUploadPath,
    filename: (req, file, cb) => {
      const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extname(file.originalname)}`;
      cb(null, uniqueName);
    },
  }),
  fileFilter: (req, file, cb) => {
    if (
      Object.values(CategoryThumbAcceptedFileTypes)
        .map(String)
        .includes(file.mimetype)
    ) {
      cb(null, true);
    } else {
      cb(new InvalidCategoryThumbMimeException(), false);
    }
  },
  limits: {
    fileSize: CategoryThumbMaxFileSizeInMB,
  },
};
