import { jest } from "@jest/globals";
import { INTERCEPTORS_METADATA } from "@nestjs/common/constants";
import { UserController } from "./user.controller";
import { UserDto } from "../business/user.dto";
import { UserService } from "../business/user.service";

const makeUser = (id: number): UserDto =>
  new UserDto({
    id,
    name: "ana",
    email: "ana@example.com",
    birthdate: new Date("1990-01-01"),
    idDocument: "doc-1",
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-02"),
  });

describe("UserController", () => {
  const userService = {
    findAll: jest.fn(),
    find: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
  const controller = new UserController(userService as unknown as UserService);

  beforeEach(() => jest.clearAllMocks());

  it("does not register a controller-level interceptor (it is global)", () => {
    expect(
      Reflect.getMetadata(INTERCEPTORS_METADATA, UserController),
    ).toBeUndefined();
  });

  it("returns users from the service without stripping ids before the interceptor", async () => {
    const user = makeUser(1);
    userService.findAll.mockResolvedValue([user]);

    const result = await controller.findAll();

    expect(result).toEqual([user]);
    expect(result[0]).toHaveProperty("id", 1);
    expect(userService.findAll).toHaveBeenCalledTimes(1);
  });

  it("returns a single user from the service", async () => {
    const user = makeUser(7);
    userService.find.mockResolvedValue(user);

    await expect(controller.findById(7)).resolves.toBe(user);
    expect(userService.find).toHaveBeenCalledWith(7);
  });

  it("creates and updates users via the service", async () => {
    const created = makeUser(2);
    const updated = makeUser(2);
    const payload = {
      name: "ana",
      email: "ana@example.com",
      birthdate: new Date("1990-01-01"),
      idDocument: "doc-2",
    };

    userService.create.mockResolvedValue(created);
    userService.update.mockResolvedValue(updated);

    await expect(controller.create(payload)).resolves.toBe(created);
    await expect(controller.update(2, { name: "bruno" })).resolves.toBe(
      updated,
    );
    expect(userService.create).toHaveBeenCalledWith(payload);
    expect(userService.update).toHaveBeenCalledWith(2, { name: "bruno" });
  });

  it("deletes a user via the service", async () => {
    userService.delete.mockResolvedValue(true);

    await expect(controller.delete(3)).resolves.toBeUndefined();
    expect(userService.delete).toHaveBeenCalledWith(3);
  });

  it("throws NotFoundException when the service returns null", async () => {
    userService.find.mockResolvedValue(null);
    userService.update.mockResolvedValue(null);
    userService.delete.mockResolvedValue(false);

    await expect(controller.findById(404)).rejects.toThrow(
      "User #404 not found",
    );
    await expect(controller.update(404, { name: "x" })).rejects.toThrow(
      "User #404 not found",
    );
    await expect(controller.delete(404)).rejects.toThrow("User #404 not found");
  });
});
