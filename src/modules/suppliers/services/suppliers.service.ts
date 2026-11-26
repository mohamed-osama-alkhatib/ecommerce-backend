// libs
import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
// entities
import { Supplier } from '../../../common/entities/supplier.entity';
// dto
import { CreateSupplierDto } from '../dto/create-supplier.dto';
import { UpdateSupplierDto } from '../dto/update-supplier.dto';
import { FindSupplierDto } from '../dto/find-supplier.dto';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private supplierRepository: Repository<Supplier>,
  ) {}

  async create(createSupplierDto: CreateSupplierDto) {
    const createdSupplier =
      await this.supplierRepository.save(createSupplierDto);
    return {
      status: 201,
      message: 'Supplier created successfully',
      data: createdSupplier,
    };
  }

  async findAll(query: FindSupplierDto) {
    const {
      // sorting
      sort = 'createdAt',
      order = 'ASC',
      // search
      search,
    } = query;

    const qb = await this.supplierRepository.createQueryBuilder('supplier');

    // ========================
    // SEARCH
    // ========================
    // example:
    // ?search=اس

    if (search) {
      qb.andWhere(
        `
        (
          supplier.name ILIKE :search
        )
        `,
        {
          search: `%${search}%`,
        },
      );
    }

    // ========================
    // SORTING
    // ========================

    const allowedSortFields = ['createdAt', 'name', 'isActive'];

    const finalSort = allowedSortFields.includes(sort) ? sort : 'createdAt';

    const finalOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    qb.orderBy(`supplier.${finalSort}`, finalOrder);

    // ========================
    // EXECUTE
    // ========================

    const [supplier, total] = await qb.getManyAndCount();

    return {
      status: 200,
      message: 'Supplier retrieved successfully',
      count: total,
      filters: search,
      data: supplier,
    };
  }

  async findOne(id: string) {
    // check supplier exist
    const supplier = await this.supplierRepository.findOne({
      where: { id },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    return {
      status: 200,
      message: 'Supplier found successfully',
      data: supplier,
    };
  }

  async update(id: string, updateSupplierDto: UpdateSupplierDto) {
    // check supplier exist
    const supplier = await this.supplierRepository.findOne({
      where: { id },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    const updatedSupplier = await this.supplierRepository.update(
      id,
      updateSupplierDto,
    );

    return {
      status: 200,
      message: 'Supplier updated successfully',
      data: updatedSupplier,
    };
  }

  async remove(id: string) {
    // check supplier exist
    const supplier = await this.supplierRepository.findOne({
      where: { id },
    });

    if (!supplier) {
      throw new NotFoundException('Supplier not found');
    }

    await this.supplierRepository.update(id, { isActive: false });
    return {
      status: 200,
      message: 'Supplier removed successfully',
    };
  }
}
