// find-supplier.dto.ts
// libs
import { IsIn, IsOptional, IsString } from 'class-validator';

export class FindSupplierDto {
  // =========================================================
  // SORT
  // =========================================================

  @IsOptional()
  @IsIn(['createdAt', 'name', 'isActive'])
  sort?: string = 'createdAt';

  // =========================================================
  // ORDER
  // =========================================================

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'ASC';

  // =========================================================
  // SEARCH
  // =========================================================

  @IsOptional()
  @IsString()
  search?: string;
}
