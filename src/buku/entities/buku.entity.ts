import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';
import { DetailPeminjaman } from '../../detail-peminjaman/entities/detail-peminjaman.entity.js';
import { Kategori } from '../../kategori/entities/kategori.entity.js';

@Entity('buku')
export class Buku extends AuditableEntity {
  @PrimaryColumn({ name: 'kode_buku', type: 'char', length: 10 })
  kode_buku: string;

  @Column({ type: 'varchar', length: 150 })
  judul: string;

  @Column({ type: 'varchar', length: 100 })
  penulis: string;

  @Column({ type: 'varchar', length: 100 })
  penerbit: string;

  @Column({ type: 'int' })
  tahun_terbit: number;

  @Column({ type: 'int', default: 0 })
  stok: number;

  @Column({ name: 'kode_kategori', type: 'char', length: 5 })
  kode_kategori: string;

  @ManyToOne(() => Kategori, (kategori) => kategori.buku, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'kode_kategori' })
  kategori: Relation<Kategori>;

  @OneToMany(() => DetailPeminjaman, (detail) => detail.buku)
  detailPeminjaman: Relation<DetailPeminjaman[]>;

  // Method enkapsulasi domain (Pertemuan 3): validasi perubahan stok
  public kurangiStok(jumlah: number): void {
    if (jumlah <= 0) {
      throw new Error('Jumlah buku yang dipinjam harus lebih dari 0');
    }
    if (this.stok < jumlah) {
      throw new Error(
        `Stok buku "${this.judul}" tidak mencukupi (tersedia: ${this.stok})`,
      );
    }
    this.stok -= jumlah;
  }

  public tambahStok(jumlah: number): void {
    if (jumlah <= 0) {
      throw new Error('Jumlah buku yang dikembalikan harus lebih dari 0');
    }
    this.stok += jumlah;
  }
}
