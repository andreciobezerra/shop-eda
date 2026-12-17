import { jest } from "@jest/globals";
import { ProductRepository } from "../persistence/product.repository";
import { CreateProductDto, ProductDto, UpdateProductDto } from "./product.dto";
import { ProductService } from "./product.service";

const makeProduct = (id: number, sku = "sku-1"): ProductDto =>
  new ProductDto({
    id,
    name: "Notebook",
    description: "A simple notebook",
    sku,
    price: "19.90",
    stock: 10,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-02"),
  });

describe("ProductService", () => {
  const repository = {
    find: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findBySku: jest.fn(),
  };
  const service = new ProductService(
    repository as unknown as ProductRepository,
  );

  const createData: CreateProductDto = {
    name: "Notebook",
    description: "A simple notebook",
    sku: "sku-2",
    price: "19.90",
    stock: 10,
  };
  const updateData: UpdateProductDto = { name: "Pen" };

  beforeEach(() => jest.clearAllMocks());

  it("finds a product by id through the repository", async () => {
    const product = makeProduct(1);
    repository.find.mockResolvedValue(product);

    await expect(service.find(1)).resolves.toBe(product);
    expect(repository.find).toHaveBeenCalledWith(1);
  });

  it("returns null when the repository cannot find a product", async () => {
    repository.find.mockResolvedValue(null);

    await expect(service.find(404)).resolves.toBeNull();
  });

  it("lists products with default pagination", async () => {
    const products = [makeProduct(1), makeProduct(2, "sku-2")];
    repository.findAll.mockResolvedValue(products);

    await expect(service.findAll()).resolves.toBe(products);
    expect(repository.findAll).toHaveBeenCalledWith({}, 10, 0);
  });

  it("lists products with filters and explicit pagination", async () => {
    const products = [makeProduct(1)];
    const filters = { name: "Notebook" };
    repository.findAll.mockResolvedValue(products);

    await expect(service.findAll(filters, 5, 20)).resolves.toBe(products);
    expect(repository.findAll).toHaveBeenCalledWith(filters, 5, 20);
  });

  it("creates a product through the repository", async () => {
    const created = makeProduct(2);
    repository.create.mockResolvedValue(created);

    await expect(service.create(createData)).resolves.toBe(created);
    expect(repository.create).toHaveBeenCalledWith(createData);
  });

  it("updates a product through the repository", async () => {
    const updated = makeProduct(2);
    repository.update.mockResolvedValue(updated);

    await expect(service.update(2, updateData)).resolves.toBe(updated);
    expect(repository.update).toHaveBeenCalledWith(2, updateData);
  });

  it("returns null when updating a missing product", async () => {
    repository.update.mockResolvedValue(null);

    await expect(service.update(404, updateData)).resolves.toBeNull();
  });

  it("deletes a product through the repository", async () => {
    repository.delete.mockResolvedValue(true);

    await expect(service.delete(3)).resolves.toBe(true);
    expect(repository.delete).toHaveBeenCalledWith(3);
  });

  it("returns false when deleting a missing product", async () => {
    repository.delete.mockResolvedValue(false);

    await expect(service.delete(404)).resolves.toBe(false);
  });

  it("finds a product by sku through the repository", async () => {
    const product = makeProduct(5, "sku-special");
    repository.findBySku.mockResolvedValue(product);

    await expect(service.findBySku("sku-special")).resolves.toBe(product);
    expect(repository.findBySku).toHaveBeenCalledWith("sku-special");
  });

  it("returns null when no product has the sku", async () => {
    repository.findBySku.mockResolvedValue(null);

    await expect(service.findBySku("missing")).resolves.toBeNull();
  });
});
