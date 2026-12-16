/**
 * Persistence-agnostic CRUD contract.
 *
 * Only DTOs cross this boundary. Entity mapping is an infrastructure concern.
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
