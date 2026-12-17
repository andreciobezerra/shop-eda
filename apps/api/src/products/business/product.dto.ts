import { Immutable } from "@shared/decorators";
import { BaseDto } from "@shared/dtos";

interface ProductData extends BaseDto {
  name: string;
  description: string | null;
  sku: string;
  price: string;
  stock: number;
}

@Immutable
export class ProductDto implements ProductData {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly sku: string;
  readonly price: string;
  readonly stock: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: ProductData) {
    this.id = data.id;
    this.name = data.name;
    this.description = data.description;
    this.sku = data.sku;
    this.price = data.price;
    this.stock = data.stock;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }
}

/** Response shape sent to clients: everything except the internal id. */
export type ProductResponseDto = Omit<ProductDto, "id">;

export type CreateProductDto = Pick<
  ProductDto,
  "name" | "description" | "sku" | "price" | "stock"
>;

export type UpdateProductDto = Partial<
  Pick<ProductDto, keyof CreateProductDto>
>;
