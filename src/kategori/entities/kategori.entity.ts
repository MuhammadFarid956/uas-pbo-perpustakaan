import { Column, Entity, OneToMany, PrimaryColumn, type Relation } from 'typeorm';
import { Buku } from '../../buku/entities/buku.entity.js';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';

@Entity('kategori')
export class Kategori extends AuditableEntity {
  @PrimaryColumn({ name: 'kode_kategori', type: 'char', length: 5 })
  kode_kategori: string;

  @Column({ type: 'varchar', length: 100 })
  nama_kategori: string;

  @OneToMany(() => Buku, (buku) => buku.kategori)
  buku: Relation<Buku[]>;
}
