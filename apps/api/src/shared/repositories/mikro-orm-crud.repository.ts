import {
  EntityManager,
  EntityName,
  FilterQuery,
  RequiredEntityData,
} from "@mikro-orm/core";
import { BaseEntity } from "@shared/entities/base.entity";
import { Mapper } from "@shared/mappers/mapper.interface";
import { CrudRepository } from "@shared/repositories/crud.repository";

/**
 * Generic MikroORM CRUD repository implementation.
 *
 * Concrete repositories extend this class, supply the entity, mapper and
 * entity name, then add only their entity-specific queries.
 */
export abstract class MikroOrmCrudRepository<
  TEntity extends BaseEntity,
  TDto,
  TCreateDto,
  TUpdateDto,
> implements CrudRepository<TDto, TCreateDto, TUpdateDto> {
  constructor(
    protected readonly em: EntityManager,
    protected readonly entityName: EntityName<TEntity>,
    protected readonly mapper: Mapper<TEntity, TDto>,
  ) {}

  async find(id: number): Promise<TDto | null> {
    const entity = await this.em.findOne(this.entityName, {
      id,
    } as FilterQuery<TEntity>);

    return entity ? this.mapper.fromEntity(entity) : null;
  }

  async findAll(
    filters: Partial<TDto> = {},
    limit = 10,
    offset = 0,
  ): Promise<TDto[]> {
    const where = this.mapper.toEntity(filters) as FilterQuery<TEntity>;
    const entities = await this.em.find(this.entityName, where, {
      limit,
      offset,
    });

    return entities.map((entity) => this.mapper.fromEntity(entity));
  }

  async create(data: TCreateDto): Promise<TDto> {
    const payload = this.mapper.toEntity(
      data as unknown as Partial<TDto>,
    ) as unknown as RequiredEntityData<TEntity>;
    const entity = this.em.create(this.entityName, payload);
    await this.em.persist(entity).flush();

    return this.mapper.fromEntity(entity);
  }

  async update(id: number, data: TUpdateDto): Promise<TDto | null> {
    const entity = await this.em.findOne(this.entityName, {
      id,
    } as FilterQuery<TEntity>);

    if (!entity) {
      return null;
    }

    this.em.assign(
      entity,
      this.mapper.toEntity(data as unknown as Partial<TDto>) as never,
    );
    await this.em.flush();

    return this.mapper.fromEntity(entity);
  }

  async delete(id: number): Promise<boolean> {
    const entity = await this.em.findOne(this.entityName, {
      id,
    } as FilterQuery<TEntity>);

    if (!entity) {
      return false;
    }

    await this.em.remove(entity).flush();
    return true;
  }
}
