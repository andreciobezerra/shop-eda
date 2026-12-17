import { Mapper } from "@shared/mappers/mapper.interface";
import { Product } from "../business/product.entity";
import { ProductDto } from "../business/product.dto";

export class ProductMapper {
  static fromEntity(entity: Product): ProductDto {
    return new ProductDto({
      id: entity.id,
      name: entity.name,
      description: entity.description ?? null,
      sku: entity.sku,
      price: String(entity.price),
      stock: entity.stock,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }

  static toEntity(dto: Partial<ProductDto>): Partial<Product> {
    const entity: Partial<Product> = {};

    if (dto.id !== undefined) entity.id = dto.id;
    if (dto.name !== undefined) entity.name = dto.name;
    if (dto.description !== undefined) entity.description = dto.description;
    if (dto.sku !== undefined) entity.sku = dto.sku;
    if (dto.price !== undefined) entity.price = dto.price;
    if (dto.stock !== undefined) entity.stock = dto.stock;
    if (dto.createdAt !== undefined) entity.createdAt = dto.createdAt;
    if (dto.updatedAt !== undefined) entity.updatedAt = dto.updatedAt;

    return entity;
  }
}

// Compile-time check: static API conforms to the mapper contract.
const _mapperContract: Mapper<Product, ProductDto> = {
  fromEntity: ProductMapper.fromEntity,
  toEntity: ProductMapper.toEntity,
};
void _mapperContract;
