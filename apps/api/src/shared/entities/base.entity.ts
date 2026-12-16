import { defineEntity, p } from "@mikro-orm/core";

export const BaseEntitySchema = defineEntity({
  name: "BaseEntity",
  abstract: true,
  properties: {
    id: p.integer().primary().autoincrement(),
    createdAt: p.datetime().onCreate(() => new Date()),
    updatedAt: p
      .datetime()
      .onCreate(() => new Date())
      .onUpdate(() => new Date()),
  },
});

export class BaseEntity extends BaseEntitySchema.class {}

BaseEntitySchema.setClass(BaseEntity);
