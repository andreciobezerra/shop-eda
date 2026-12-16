import { CallHandler, ExecutionContext } from "@nestjs/common";
import { firstValueFrom, of } from "rxjs";
import { UserDto } from "../../users/business/user.dto";
import { OmitIdInterceptor } from "./omit-id.interceptor";

const context = {} as ExecutionContext;
const handler = (value: unknown): CallHandler => ({ handle: () => of(value) });

const makeUser = (id: number, name: string): UserDto =>
  new UserDto({
    id,
    name,
    email: `${name}@example.com`,
    birthdate: new Date("1990-01-01"),
    idDocument: `doc-${id}`,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-02"),
  });

describe("OmitIdInterceptor", () => {
  const interceptor = new OmitIdInterceptor();

  it("removes id from a single DTO response", async () => {
    const user = makeUser(1, "ana");

    const result = await firstValueFrom(
      interceptor.intercept(context, handler(user)),
    );

    expect(result).not.toHaveProperty("id");
    expect(result).toMatchObject({
      name: "ana",
      email: "ana@example.com",
      idDocument: "doc-1",
    });
    expect(user).toHaveProperty("id", 1);
  });

  it("removes id from every DTO in an array response", async () => {
    const users = [makeUser(1, "ana"), makeUser(2, "bruno")];

    const result = (await firstValueFrom(
      interceptor.intercept(context, handler(users)),
    )) as Record<string, unknown>[];

    expect(result).toHaveLength(2);
    expect(result.every((user) => !("id" in user))).toBe(true);
    expect(result.map((user) => user.name)).toEqual(["ana", "bruno"]);
    expect(users[0]).toHaveProperty("id", 1);
  });

  it("does not alter non-object responses", async () => {
    await expect(
      firstValueFrom(interceptor.intercept(context, handler(null))),
    ).resolves.toBeNull();

    await expect(
      firstValueFrom(interceptor.intercept(context, handler(undefined))),
    ).resolves.toBeUndefined();

    await expect(
      firstValueFrom(interceptor.intercept(context, handler("ok"))),
    ).resolves.toBe("ok");
  });
});
