import { Mapper } from "@shared/mappers/mapper.interface";
import { User } from "../business/user.entity";
import { UserDto } from "../business/user.dto";

export class UserMapper {
  static fromEntity(entity: User): UserDto {
    return new UserDto({
      id: entity.id,
      name: entity.name,
      email: entity.email,
      birthdate: entity.birthdate,
      idDocument: entity.idDocument,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toEntity(dto: Partial<UserDto>): Partial<User> {
    const entity: Partial<User> = {};

    if (dto.id !== undefined) entity.id = dto.id;
    if (dto.name !== undefined) entity.name = dto.name;
    if (dto.email !== undefined) entity.email = dto.email;
    if (dto.birthdate !== undefined) entity.birthdate = dto.birthdate;
    if (dto.idDocument !== undefined) entity.idDocument = dto.idDocument;
    if (dto.createdAt !== undefined) entity.createdAt = dto.createdAt;
    if (dto.updatedAt !== undefined) entity.updatedAt = dto.updatedAt;

    return entity;
  }
}

// Compile-time check: static API conforms to the mapper contract.
const _mapperContract: Mapper<User, UserDto> = {
  fromEntity: UserMapper.fromEntity,
  toEntity: UserMapper.toEntity,
};
void _mapperContract;
