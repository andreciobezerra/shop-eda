import { Module } from "@nestjs/common";
import { GlobalInterceptorsModule } from "@shared/interceptors";
import { AppConfigModule } from "../config/config.module";
import { DatabaseModule } from "../database/database.module";
import { ProductModule } from "../products/product.module";
import { UserModule } from "../users/user.module";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";

@Module({
  imports: [
    AppConfigModule,
    DatabaseModule,
    GlobalInterceptorsModule,
    UserModule,
    ProductModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
