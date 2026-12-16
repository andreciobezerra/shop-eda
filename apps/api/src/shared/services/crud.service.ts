import { CrudRepository } from "@shared/repositories/crud.repository";

/**
 * Generic CRUD application service.
 *
 * Depends only on the repository contract, so no persistence details or
 * entities leak into the service layer.
 */
export abstract class CrudService<TDto, TCreateDto, TUpdateDto> {
  constructor(
    protected readonly repository: CrudRepository<TDto, TCreateDto, TUpdateDto>,
  ) {}

  find(id: number): Promise<TDto | null> {
    return this.repository.find(id);
  }

  findAll(
    filters: Partial<TDto> = {},
    limit = 10,
    offset = 0,
  ): Promise<TDto[]> {
    return this.repository.findAll(filters, limit, offset);
  }

  create(data: TCreateDto): Promise<TDto> {
    return this.repository.create(data);
  }

  update(id: number, data: TUpdateDto): Promise<TDto | null> {
    return this.repository.update(id, data);
  }

  delete(id: number): Promise<boolean> {
    return this.repository.delete(id);
  }
}
