import {
  ApiResponse,
  PaginatedResponse,
} from '../interfaces/api-response.interface';

export class ResponseHelper {
  static success<T>(data: T, message = 'Operation successful'): ApiResponse<T> {
    return {
      success: true,
      message,
      data,
    };
  }

  static created<T>(
    data: T,
    message = 'Resource created successfully',
  ): ApiResponse<T> {
    return {
      success: true,
      message,
      data,
    };
  }

  static updated<T>(
    data: T,
    message = 'Resource updated successfully',
  ): ApiResponse<T> {
    return {
      success: true,
      message,
      data,
    };
  }

  static deleted(message = 'Resource deleted successfully'): ApiResponse<null> {
    return {
      success: true,
      message,
      data: null,
    };
  }

  static error(
    code: string,
    message: string,
    details?: unknown,
  ): ApiResponse<null> {
    return {
      success: false,
      message,
      error: {
        code,
        details,
      },
    };
  }

  static paginated<T>(
    data: T[],
    page: number,
    limit: number,
    total: number,
    message = 'Data retrieved successfully',
  ): PaginatedResponse<T> {
    return {
      success: true,
      message,
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
