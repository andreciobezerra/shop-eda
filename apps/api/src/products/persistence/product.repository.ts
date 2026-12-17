import { CrudRepository } from "@shared/repositories/crud.repository";
import {
  CreateProductDto,
  ProductDto,
  UpdateProductDto,
} from "../business/product.dto";

export interface ProductRepository extends CrudRepository<
  ProductDto,
  CreateProductDto,
  UpdateProductDto
> {
  findBySku(sku: string): Promise<ProductDto | null>;
}

export const ProductRepository = Symbol("ProductRepository");
