import { Module } from "@nestjs/common";
import { MikroOrmModule } from "@mikro-orm/nestjs";
import { Product } from "./business/product.entity";
import { ProductService } from "./business/product.service";
import { ProductController } from "./presentation/product.controller";
import { MikroOrmProductRepository } from "./persistence/product.mikro-orm.repository";
import { ProductRepository } from "./persistence/product.repository";

@Module({
  imports: [MikroOrmModule.forFeature([Product])],
  controllers: [ProductController],
  providers: [
    ProductService,
    {
      provide: ProductRepository,
      useClass: MikroOrmProductRepository,
    },
  ],
  exports: [ProductService],
})
export class ProductModule {}
