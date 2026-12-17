import { Inject, Injectable } from "@nestjs/common";
import { CrudService } from "@shared/services/crud.service";
import { CreateProductDto, ProductDto, UpdateProductDto } from "./product.dto";
import { ProductRepository } from "../persistence/product.repository";

@Injectable()
export class ProductService extends CrudService<
  ProductDto,
  CreateProductDto,
  UpdateProductDto
> {
  constructor(
    @Inject(ProductRepository)
    protected readonly productRepository: ProductRepository,
  ) {
    super(productRepository);
  }

  findBySku(sku: string): Promise<ProductDto | null> {
    return this.productRepository.findBySku(sku);
  }
}
