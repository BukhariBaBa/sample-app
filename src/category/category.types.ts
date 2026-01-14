export type MulterFile = Express.Multer.File;

export enum CategoryThumbAcceptedFileTypes {
  JPG = 'image/jpeg',
  PNG = 'image/png',
  GIF = 'image/gif',
  WEBP = 'image/webp',
}

export const CategoryThumbUploadPath = './uploads';

export const CategoryThumbMaxFileSizeInMB = 1024 * 1024 * 5;
