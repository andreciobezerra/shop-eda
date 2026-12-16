import { jest } from "@jest/globals";
import { UserRepository } from "../persistence/user.repository";
import { CreateUserDto, UpdateUserDto, UserDto } from "./user.dto";
import { UserService } from "./user.service";

const makeUser = (id: number, email = "ana@example.com"): UserDto =>
  new UserDto({
    id,
    name: "ana",
    email,
    birthdate: new Date("1990-01-01"),
    idDocument: `doc-${id}`,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-02"),
  });

describe("UserService", () => {
  const repository = {
    find: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
    findByEmail: jest.fn(),
  };
  const service = new UserService(repository as unknown as UserRepository);

  const createData: CreateUserDto = {
    name: "ana",
    email: "ana@example.com",
    birthdate: new Date("1990-01-01"),
    idDocument: "doc-2",
  };
  const updateData: UpdateUserDto = { name: "bruno" };

  beforeEach(() => jest.clearAllMocks());

  it("finds a user by id through the repository", async () => {
    const user = makeUser(1);
    repository.find.mockResolvedValue(user);

    await expect(service.find(1)).resolves.toBe(user);
    expect(repository.find).toHaveBeenCalledWith(1);
  });

  it("returns null when the repository cannot find a user", async () => {
    repository.find.mockResolvedValue(null);

    await expect(service.find(404)).resolves.toBeNull();
  });

  it("lists users with default pagination", async () => {
    const users = [makeUser(1), makeUser(2)];
    repository.findAll.mockResolvedValue(users);

    await expect(service.findAll()).resolves.toBe(users);
    expect(repository.findAll).toHaveBeenCalledWith({}, 10, 0);
  });

  it("lists users with filters and explicit pagination", async () => {
    const users = [makeUser(1)];
    const filters = { name: "ana" };
    repository.findAll.mockResolvedValue(users);

    await expect(service.findAll(filters, 5, 20)).resolves.toBe(users);
    expect(repository.findAll).toHaveBeenCalledWith(filters, 5, 20);
  });

  it("creates a user through the repository", async () => {
    const created = makeUser(2);
    repository.create.mockResolvedValue(created);

    await expect(service.create(createData)).resolves.toBe(created);
    expect(repository.create).toHaveBeenCalledWith(createData);
  });

  it("updates a user through the repository", async () => {
    const updated = makeUser(2);
    repository.update.mockResolvedValue(updated);

    await expect(service.update(2, updateData)).resolves.toBe(updated);
    expect(repository.update).toHaveBeenCalledWith(2, updateData);
  });

  it("returns null when updating a missing user", async () => {
    repository.update.mockResolvedValue(null);

    await expect(service.update(404, updateData)).resolves.toBeNull();
  });

  it("deletes a user through the repository", async () => {
    repository.delete.mockResolvedValue(true);

    await expect(service.delete(3)).resolves.toBe(true);
    expect(repository.delete).toHaveBeenCalledWith(3);
  });

  it("returns false when deleting a missing user", async () => {
    repository.delete.mockResolvedValue(false);

    await expect(service.delete(404)).resolves.toBe(false);
  });

  it("finds a user by email through the repository", async () => {
    const user = makeUser(5, "bruno@example.com");
    repository.findByEmail.mockResolvedValue(user);

    await expect(service.findByEmail("bruno@example.com")).resolves.toBe(user);
    expect(repository.findByEmail).toHaveBeenCalledWith("bruno@example.com");
  });

  it("returns null when no user has the email", async () => {
    repository.findByEmail.mockResolvedValue(null);

    await expect(
      service.findByEmail("missing@example.com"),
    ).resolves.toBeNull();
  });
});
