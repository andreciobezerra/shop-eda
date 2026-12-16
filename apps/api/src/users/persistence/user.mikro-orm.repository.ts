import { Injectable } from "@nestjs/common";
import { EntityManager } from "@mikro-orm/core";
import { MikroOrmCrudRepository } from "@shared/repositories/mikro-orm-crud.repository";
import { CreateUserDto, UpdateUserDto, UserDto } from "../business/user.dto";
import { User } from "../business/user.entity";
import { UserMapper } from "./user.mapper";
import { UserRepository } from "./user.repository";

@Injectable()
export class MikroOrmUserRepository
  extends MikroOrmCrudRepository<User, UserDto, CreateUserDto, UpdateUserDto>
  implements UserRepository
{
  constructor(em: EntityManager) {
    super(em, User, UserMapper);
  }

  async findByEmail(email: string): Promise<UserDto | null> {
    const entity = await this.em.findOne(User, { email });
    return entity ? UserMapper.fromEntity(entity) : null;
  }
}
