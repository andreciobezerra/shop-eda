import { Module } from "@nestjs/common";
import { MikroOrmModule } from "@mikro-orm/nestjs";
import { User } from "./business/user.entity";
import { UserService } from "./business/user.service";
import { UserController } from "./presentation/user.controller";
import { MikroOrmUserRepository } from "./persistence/user.mikro-orm.repository";
import { UserRepository } from "./persistence/user.repository";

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
