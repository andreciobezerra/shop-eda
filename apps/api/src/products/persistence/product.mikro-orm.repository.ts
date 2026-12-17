import { Injectable } from "@nestjs/common";
import { EntityManager } from "@mikro-orm/core";
import { MikroOrmCrudRepository } from "@shared/repositories/mikro-orm-crud.repository";
import {
  CreateProductDto,
  ProductDto,
  UpdateProductDto,
} from "../business/product.dto";
import { Product } from "../business/product.entity";
import { ProductMapper } from "./product.mapper";
import { ProductRepository } from "./product.repository";

@Injectable()
export class MikroOrmProductRepository
  extends MikroOrmCrudRepository<
    Product,
    ProductDto,
    CreateProductDto,
    UpdateProductDto
  >
  implements ProductRepository
{
  constructor(em: EntityManager) {
    super(em, Product, ProductMapper);
  }

  async findBySku(sku: string): Promise<ProductDto | null> {
    const entity = await this.em.findOne(Product, { sku });
    return entity ? ProductMapper.fromEntity(entity) : null;
  }
}
