/**
 * Persistence-agnostic CRUD contract.
 *
 * Only DTOs cross the repository boundary; entities stay inside the
 * repository implementation.
 */
export interface CrudRepository<TDto, TCreateDto, TUpdateDto> {
  find(id: number): Promise<TDto | null>;

  findAll(
    filters?: Partial<TDto>,
    limit?: number,
    offset?: number,
  ): Promise<TDto[]>;

  create(data: TCreateDto): Promise<TDto>;

  update(id: number, data: TUpdateDto): Promise<TDto | null>;

  delete(id: number): Promise<boolean>;
}
