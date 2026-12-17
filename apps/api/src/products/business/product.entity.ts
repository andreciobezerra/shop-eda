import { defineEntity, p } from "@mikro-orm/core";
import { BaseEntitySchema } from "@shared/entities/base.entity";

const ProductSchema = defineEntity({
  name: "Product",
  tableName: "products",
  extends: BaseEntitySchema,
  properties: {
    name: p.string(),
    description: p.string().nullable(),
    sku: p.string().unique(),
    price: p.decimal(),
    stock: p.integer(),
  },
});

export class Product extends ProductSchema.class {}

ProductSchema.setClass(Product);
