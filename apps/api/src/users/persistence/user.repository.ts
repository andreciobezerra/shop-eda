import { CrudRepository } from "@shared/repositories/crud.repository";
import { CreateUserDto, UpdateUserDto, UserDto } from "../business/user.dto";

export interface UserRepository extends CrudRepository<
  UserDto,
  CreateUserDto,
  UpdateUserDto
> {
  findByEmail(email: string): Promise<UserDto | null>;
}

export const UserRepository = Symbol("UserRepository");
