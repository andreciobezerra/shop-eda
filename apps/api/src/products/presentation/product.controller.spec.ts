import { jest } from "@jest/globals";
import { INTERCEPTORS_METADATA } from "@nestjs/common/constants";
import { ProductController } from "./product.controller";
import { ProductDto } from "../business/product.dto";
import { ProductService } from "../business/product.service";

const makeProduct = (id: number): ProductDto =>
  new ProductDto({
    id,
    name: "Notebook",
    description: "A simple notebook",
    sku: "sku-1",
    price: "19.90",
    stock: 10,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-02"),
  });

describe("ProductController", () => {
  const productService = {
    findAll: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
  const controller = new ProductController(
    productService as unknown as ProductService,
  );

  beforeEach(() => jest.clearAllMocks());

  it("does not register a controller-level interceptor (it is global)", () => {
    expect(
      Reflect.getMetadata(INTERCEPTORS_METADATA, ProductController),
    ).toBeUndefined();
  });

  it("returns products from the service without stripping ids before the interceptor", async () => {
    const product = makeProduct(1);
    productService.findAll.mockResolvedValue([product]);

    const result = await controller.findAll();

    expect(result).toEqual([product]);
    expect(result[0]).toHaveProperty("id", 1);
    expect(productService.findAll).toHaveBeenCalledTimes(1);
  });

  it("returns a single product from the service", async () => {
    const product = makeProduct(7);
    productService.find.mockResolvedValue(product);

    await expect(controller.findById(7)).resolves.toBe(product);
    expect(productService.find).toHaveBeenCalledWith(7);
  });

  it("creates and updates products via the service", async () => {
    const created = makeProduct(2);
    const updated = makeProduct(2);
    const payload = {
      name: "Notebook",
      description: "A simple notebook",
      sku: "sku-2",
      price: "19.90",
      stock: 10,
    };

    productService.create.mockResolvedValue(created);
    productService.update.mockResolvedValue(updated);

    await expect(controller.create(payload)).resolves.toBe(created);
    await expect(controller.update(2, { name: "Pen" })).resolves.toBe(updated);
    expect(productService.create).toHaveBeenCalledWith(payload);
    expect(productService.update).toHaveBeenCalledWith(2, { name: "Pen" });
  });

  it("deletes a product via the service", async () => {
    productService.delete.mockResolvedValue(true);

    await expect(controller.delete(3)).resolves.toBeUndefined();
    expect(productService.delete).toHaveBeenCalledWith(3);
  });

  it("throws NotFoundException when the service returns null", async () => {
    productService.find.mockResolvedValue(null);
    productService.update.mockResolvedValue(null);
    productService.delete.mockResolvedValue(false);

    await expect(controller.findById(404)).rejects.toThrow(
      "Product #404 not found",
    );
    await expect(controller.update(404, { name: "x" })).rejects.toThrow(
      "Product #404 not found",
    );
    await expect(controller.delete(404)).rejects.toThrow(
      "Product #404 not found",
    );
  });
});
