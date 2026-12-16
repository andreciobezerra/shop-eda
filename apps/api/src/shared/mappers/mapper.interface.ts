export interface Mapper<TEntity, TDto> {
  fromEntity(entity: TEntity): TDto;
  toEntity(dto: Partial<TDto>): Partial<TEntity>;
}
