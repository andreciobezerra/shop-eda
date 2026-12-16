import { Injectable } from "@nestjs/common";
import {
  EntityManager,
  FilterQuery,
  RequiredEntityData,
} from "@mikro-orm/core";
import { CreateUserDto, UpdateUserDto, UserDto } from "./user.dto";
import { User } from "./user.entity";
import { UserMapper } from "./user.mapper";
import { UserRepository } from "./user.repository";

@Injectable()
export class MikroOrmUserRepository implements UserRepository {
  constructor(private readonly em: EntityManager) {}

  async find(id: number): Promise<UserDto | null> {
    const entity = await this.em.findOne(User, { id });
    return entity ? UserMapper.fromEntity(entity) : null;
  }

  async findAll(
    filters: Partial<UserDto> = {},
    limit = 10,
    offset = 0,
  ): Promise<UserDto[]> {
    const where = UserMapper.toEntity(filters) as FilterQuery<User>;
    const entities = await this.em.find(User, where, { limit, offset });

    return entities.map((entity) => UserMapper.fromEntity(entity));
  }

  async create(data: CreateUserDto): Promise<UserDto> {
    const payload = UserMapper.toEntity(data) as RequiredEntityData<User>;
    const entity = this.em.create(User, payload);
    await this.em.persist(entity).flush();

    return UserMapper.fromEntity(entity);
  }

  async update(id: number, data: UpdateUserDto): Promise<UserDto | null> {
    const entity = await this.em.findOne(User, { id });

    if (!entity) {
      return null;
    }

    this.em.assign(entity, UserMapper.toEntity(data));
    await this.em.flush();

    return UserMapper.fromEntity(entity);
  }

  async delete(id: number): Promise<boolean> {
    const entity = await this.em.findOne(User, { id });

    if (!entity) {
      return false;
    }

    await this.em.remove(entity).flush();
    return true;
  }

  async findByEmail(email: string): Promise<UserDto | null> {
    const entity = await this.em.findOne(User, { email });
    return entity ? UserMapper.fromEntity(entity) : null;
  }
}
