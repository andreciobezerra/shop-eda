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
  CreateProductDto,
  ProductResponseDto,
  UpdateProductDto,
} from "../business/product.dto";
import { createProductSchema, updateProductSchema } from "./product.schema";
import { ProductService } from "../business/product.service";

@Controller("products")
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  async findAll(): Promise<ProductResponseDto[]> {
    return this.productService.findAll();
  }

  @Get(":id")
  async findById(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<ProductResponseDto> {
    const product = await this.productService.find(id);

    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    return product;
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ZodValidationPipe(createProductSchema))
  async create(@Body() data: CreateProductDto): Promise<ProductResponseDto> {
    return this.productService.create(data);
  }

  @Patch(":id")
  @UsePipes(new ZodValidationPipe(updateProductSchema))
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Body() data: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    const product = await this.productService.update(id, data);

    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }

    return product;
  }

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param("id", ParseIntPipe) id: number): Promise<void> {
    const deleted = await this.productService.delete(id);

    if (!deleted) {
      throw new NotFoundException(`Product #${id} not found`);
    }
  }
}
