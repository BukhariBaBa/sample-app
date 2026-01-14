import { Request } from 'express';

export interface AuthenticatedUser {
  id: number;
  email: string;
  role: string;
  permissions: string[];
}

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}

export const MIN_PASSWORD_LENGTH = 8;

export const MIN_NAME_LENGTH = 2;
