import { MODULE_METADATA } from "@nestjs/common/constants";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { GlobalInterceptorsModule } from "./global-interceptors.module";
import { OmitIdInterceptor } from "./omit-id.interceptor";

interface ProviderRegistration {
  provide: unknown;
  useClass?: unknown;
}

describe("GlobalInterceptorsModule", () => {
  it("registers OmitIdInterceptor as an application-wide interceptor", () => {
    const providers = Reflect.getMetadata(
      MODULE_METADATA.PROVIDERS,
      GlobalInterceptorsModule,
    ) as ProviderRegistration[];

    const registration = providers.find(
      (provider) => provider?.provide === APP_INTERCEPTOR,
    );

    expect(registration).toBeDefined();
    expect(registration?.useClass).toBe(OmitIdInterceptor);
  });
});
