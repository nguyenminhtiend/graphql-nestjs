import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;

    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('Authorization header is missing');
    }

    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer') {
      throw new UnauthorizedException('Invalid authorization type');
    }

    if (!token) {
      throw new UnauthorizedException('Token is missing');
    }

    // Simple token validation - replace with your own logic
    // For example, you could validate against a database, JWT, etc.
    if (token !== 'your-secret-token') {
      throw new UnauthorizedException('Invalid token');
    }

    // Optionally attach user info to request
    request.user = { id: 'user-id', token };

    return true;
  }
}
