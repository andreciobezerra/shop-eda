import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable, map } from "rxjs";

/** Removes `id` from outgoing responses without mutating the source DTO. */
function omitId(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(omitId);
  }

  if (value !== null && typeof value === "object") {
    const { id: _id, ...rest } = value as Record<string, unknown>;
    return rest;
  }

  return value;
}

@Injectable()
export class OmitIdInterceptor implements NestInterceptor {
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    return next.handle().pipe(map(omitId));
  }
}
