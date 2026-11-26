import { PartialType } from '@nestjs/mapped-types';
import { SupplierDto } from './supplier.dto';

export class UpdateSupplierDto extends PartialType(SupplierDto) {
  name?: string;
  websiteUrl?: string;
  phoneNumber?: string;
  email?: string;
  isActive?: boolean;
  description?: string;
}
