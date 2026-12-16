import { Module } from "@nestjs/common";
import { MikroOrmModule } from "@mikro-orm/nestjs";
import { User } from "./user.entity";
import { UserController } from "./user.controller";
import { MikroOrmUserRepository } from "./user.mikro-orm.repository";
import { UserRepository } from "./user.repository";
import { UserService } from "./user.service";

@Module({
  imports: [MikroOrmModule.forFeature([User])],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: UserRepository,
      useClass: MikroOrmUserRepository,
    },
  ],
  exports: [UserService],
})
export class UserModule {}
