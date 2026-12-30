import {
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
  DeleteDateColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * Kelas induk abstrak (konsep Pewarisan / Inheritance — Pertemuan 4 & 5).
 * Dinamai AuditableEntity agar tidak bentrok dengan BaseEntity bawaan TypeORM.
 * Seluruh 7 entity mewarisi kolom created_at, updated_at, dan deleted_at dari kelas ini.
 */
export abstract class AuditableEntity {
  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt?: Date | null;

  @BeforeInsert()
  protected setCreationDate(): void {
    const now = new Date();
    this.createdAt = now;
    this.updatedAt = now;
  }

  @BeforeUpdate()
  protected setUpdateDate(): void {
    this.updatedAt = new Date();
  }
}
