import { UnsupportedMediaTypeException } from '@nestjs/common';
import { CategoryThumbAcceptedFileTypes } from '../category.types';

export class InvalidCategoryThumbMimeException extends UnsupportedMediaTypeException {
  constructor() {
    const supportedMimeTypes = Object.values(
      CategoryThumbAcceptedFileTypes,
    ).join(',');
    super(
      `Invalid category thumb mime type. Supported mime types: ${supportedMimeTypes}`,
    );
  }
}
