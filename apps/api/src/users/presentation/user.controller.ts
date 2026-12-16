import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UsePipes,
} from "@nestjs/common";
import { ZodValidationPipe } from "@shared/pipes/zod-validation.pipe";
import {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
} from "../business/user.dto";
import { createUserSchema, updateUserSchema } from "./user.schema";
import { UserService } from "../business/user.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  async findAll(): Promise<UserResponseDto[]> {
    return this.userService.findAll();
  }

  @Get(":id")
  async findById(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<UserResponseDto> {
    const user = await this.userService.find(id);

    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return user;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ZodValidationPipe(createUserSchema))
  async create(@Body() data: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.create(data);
  }

  @Patch(":id")
  @UsePipes(new ZodValidationPipe(updateUserSchema))
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() data: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const user = await this.userService.update(id, data);

    if (!user) {
      throw new NotFoundException(`User #${id} not found`);
    }

    return user;
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param("id", ParseIntPipe) id: number): Promise<void> {
    const deleted = await this.userService.delete(id);

    if (!deleted) {
      throw new NotFoundException(`User #${id} not found`);
    }
  }
}
