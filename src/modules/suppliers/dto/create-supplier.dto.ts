import { PartialType } from '@nestjs/mapped-types';
import { SupplierDto } from './supplier.dto';

export class CreateSupplierDto extends PartialType(SupplierDto) {
  name!: string;
  websiteUrl?: string;
  phoneNumber!: string;
  email?: string;
  isActive?: boolean;
  description!: string;
}
