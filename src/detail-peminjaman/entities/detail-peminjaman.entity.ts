import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { Buku } from '../../buku/entities/buku.entity.js';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';
import { Peminjaman } from '../../peminjaman/entities/peminjaman.entity.js';

@Entity('detail_peminjaman')
@Unique('uq_peminjaman_buku', ['id_peminjaman', 'kode_buku'])
export class DetailPeminjaman extends AuditableEntity {
  @PrimaryGeneratedColumn({ name: 'id_detail', type: 'int' })
  id_detail: number;

  @Column({ name: 'id_peminjaman', type: 'int' })
  id_peminjaman: number;

  @Column({ name: 'kode_buku', type: 'char', length: 10 })
  kode_buku: string;

  @Column({ type: 'int', default: 1 })
  jumlah: number;

  @ManyToOne(() => Peminjaman, (peminjaman) => peminjaman.detailPeminjaman, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'id_peminjaman' })
  peminjaman: Relation<Peminjaman>;

  @ManyToOne(() => Buku, (buku) => buku.detailPeminjaman, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'kode_buku' })
  buku: Relation<Buku>;
}
