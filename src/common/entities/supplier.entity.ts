import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('suppliers')
export class Supplier {
  // =========================================================
  // ID
  // =========================================================
  @PrimaryGeneratedColumn('uuid')
  id!: string;
  // =========================================================
  // CREATED AT
  // =========================================================
  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;
  // =========================================================
  // NAME
  // =========================================================
  @Column({ type: 'varchar', length: 20 })
  name!: string;
  // =========================================================
  // WEBSITE URL
  // =========================================================
  @Column({ type: 'varchar', length: 100, nullable: true })
  websiteUrl?: string;
  // =========================================================
  // PHONE NUMBER
  // =========================================================
  @Column({ type: 'varchar', length: 15 })
  phoneNumber!: string;
  // =========================================================
  // EMAIL
  // =========================================================
  @Column({ type: 'varchar', length: 50, nullable: true })
  email?: string;
  // =========================================================
  // IS ACTIVE
  // =========================================================
  @Column({ type: 'boolean', default: true })
  isActive!: boolean;
  // =========================================================
  // DESCRIPTION
  // =========================================================
  @Column({ type: 'varchar', length: 100 })
  description!: string;
}
