import { Immutable } from "@shared/decorators";
import { BaseDto } from "@shared/dtos";

interface UserData extends BaseDto {
  name: string;
  email: string;
  birthdate: Date;
  idDocument: string;
}

@Immutable
export class UserDto implements UserData {
  readonly id: number;
  readonly name: string;
  readonly email: string;
  readonly birthdate: Date;
  readonly idDocument: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: UserData) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.birthdate = data.birthdate;
    this.idDocument = data.idDocument;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }
}

/** Response shape sent to clients: everything except the internal id. */
export type UserResponseDto = Omit<UserDto, "id">;

export type CreateUserDto = Pick<
  UserDto,
  "name" | "email" | "birthdate" | "idDocument"
>;

export type UpdateUserDto = Partial<Pick<UserDto, keyof CreateUserDto>>;
