import { Inject, Injectable } from "@nestjs/common";
import { CrudService } from "@shared/services/crud.service";
import { CreateUserDto, UpdateUserDto, UserDto } from "./user.dto";
import { UserRepository } from "../persistence/user.repository";

@Injectable()
export class UserService extends CrudService<
  UserDto,
  CreateUserDto,
  UpdateUserDto
> {
  constructor(
    @Inject(UserRepository)
    protected readonly userRepository: UserRepository,
  ) {
    super(userRepository);
  }

  findByEmail(email: string): Promise<UserDto | null> {
    return this.userRepository.findByEmail(email);
  }
}
