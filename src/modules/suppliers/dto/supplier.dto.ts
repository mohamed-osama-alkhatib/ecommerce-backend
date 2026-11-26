import { Type } from 'class-transformer';
import { IsBoolean, IsString, IsUrl, Length } from 'class-validator';

export class SupplierDto {
  // =========================================================
  // NAME
  // =========================================================
  @IsString({ message: 'Name must be a string' })
  @Length(1, 20, { message: 'Name must be between 1 and 20 characters' })
  name!: string;
  // =========================================================
  // WEBSITE URL
  // =========================================================
  @IsString({ message: 'Website URL must be a string' })
  @Length(1, 100, {
    message: 'Website URL must be between 1 and 100 characters',
  })
  @IsUrl({}, { message: 'Website URL must be a valid URL' })
  websiteUrl?: string;
  // =========================================================
  // PHONE NUMBER
  // =========================================================
  @IsString({ message: 'Phone number must be a string' })
  @Length(1, 15, {
    message: 'Phone number must be between 1 and 15 characters',
  })
  phoneNumber!: string;
  // =========================================================
  // EMAIL
  // =========================================================
  @IsString({ message: 'Email must be a string' })
  @Length(1, 50, { message: 'Email must be between 1 and 50 characters' })
  @IsUrl({}, { message: 'Email must be a valid email' })
  email?: string;
  // =========================================================
  // IS ACTIVE
  // =========================================================
  @Type(() => Boolean)
  @IsBoolean({ message: 'Active status must be a boolean' })
  isActive?: boolean;
  // =========================================================
  // DESCRIPTION
  // =========================================================
  @IsString({ message: 'Description must be a string' })
  @Length(1, 100, {
    message: 'Description must be between 1 and 100 characters',
  })
  description!: string;
}
