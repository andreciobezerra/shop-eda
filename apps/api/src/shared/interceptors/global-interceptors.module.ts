import { Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { OmitIdInterceptor } from "./omit-id.interceptor";

/** Registers cross-cutting interceptors once for the whole application. */
@Module({
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: OmitIdInterceptor,
    },
  ],
})
export class GlobalInterceptorsModule {}
