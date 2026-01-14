import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { createHmac, timingSafeEqual } from 'crypto';

@Injectable()
export class SignatureGuard implements CanActivate {
  private readonly SIGNATURE_TTL_MS = 2 * 60 * 1000; // 2 minutes

  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const signature = request.headers['x-signature'] as string;
    const timestamp = request.headers['x-timestamp'] as string;

    if (!signature || !timestamp) {
      throw new UnauthorizedException('Missing signature headers');
    }

    const timestampNum = parseInt(timestamp, 10);
    if (isNaN(timestampNum)) {
      throw new UnauthorizedException('Invalid timestamp format');
    }

    const now = Date.now();
    const timeDiff = Math.abs(now - timestampNum);
    if (timeDiff > this.SIGNATURE_TTL_MS) {
      throw new UnauthorizedException('Request expired');
    }

    const apiSecret = this.configService.get<string>('API_SECRET');
    if (!apiSecret) {
      throw new Error(
        'API_SECRET not configured in environment. Please set API_SECRET in your .env file.',
      );
    }

    const payload = `${request.method}:${request.originalUrl}`;
    const expectedSignature = createHmac('sha256', apiSecret)
      .update(`${payload}:${timestamp}`)
      .digest('hex');

    try {
      const signatureBuffer = Buffer.from(signature, 'hex');
      const expectedBuffer = Buffer.from(expectedSignature, 'hex');

      if (signatureBuffer.length !== expectedBuffer.length) {
        throw new UnauthorizedException('Invalid signature');
      }

      if (!timingSafeEqual(signatureBuffer, expectedBuffer)) {
        throw new UnauthorizedException('Invalid signature');
      }
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Invalid signature format');
    }

    return true;
  }
}
