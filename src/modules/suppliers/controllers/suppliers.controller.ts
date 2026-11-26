import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import { SuppliersService } from '../services/suppliers.service';
import { CreateSupplierDto } from '../dto/create-supplier.dto';
import { UpdateSupplierDto } from '../dto/update-supplier.dto';
import { AuthGuard } from '../../../common/guards/jwt-auth.guard';
import { Roles } from '../../../common/decorators/roles.decorator';
import { FindSupplierDto } from '../dto/find-supplier.dto';

@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  // =========================================================
  // @Docs admin & employee can create supplier
  // @Route POST suppliers
  // =========================================================
  @Post()
  @UseGuards(AuthGuard)
  @Roles(['admin', 'employee', 'client'])
  create(
    @Body(new ValidationPipe({ forbidNonWhitelisted: true }))
    createSupplierDto: CreateSupplierDto,
  ) {
    return this.suppliersService.create(createSupplierDto);
  }

  // =========================================================
  // @Docs admin can get all coupons
  // @Route GET coupons
  // =========================================================
  @Get()
  @UseGuards(AuthGuard)
  @Roles(['admin', 'employee', 'client'])
  findAll(@Query() query: FindSupplierDto) {
    return this.suppliersService.findAll(query);
  }

  // =========================================================
  // @Docs admin & employee can get coupon
  // @Route GET one coupon/id
  // =========================================================
  @Get(':id')
  @UseGuards(AuthGuard)
  @Roles(['admin', 'employee', 'client'])
  findOne(@Param('id') id: string) {
    return this.suppliersService.findOne(id);
  }

  // =========================================================
  // @Docs admin & employee can update coupon
  // @Route PATCH coupon/id
  // @Accuss private "admin"
  // =========================================================
  @Patch(':id')
  @UseGuards(AuthGuard)
  @Roles(['admin', 'employee', 'client'])
  update(
    @Param('id') id: string,
    @Body(new ValidationPipe({ forbidNonWhitelisted: true }))
    updateSupplierDto: UpdateSupplierDto,
  ) {
    return this.suppliersService.update(id, updateSupplierDto);
  }

  // =========================================================
  // @Docs admin can delete coupon
  // @Route DELETE coupon/id
  // @Accuss private "admin"
  // =========================================================
  @Delete(':id')
  @UseGuards(AuthGuard)
  @Roles(['admin', 'employee', 'client'])
  remove(@Param('id') id: string) {
    return this.suppliersService.remove(id);
  }
}
