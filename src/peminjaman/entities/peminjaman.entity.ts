import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';
import { DetailPeminjaman } from '../../detail-peminjaman/entities/detail-peminjaman.entity.js';
import { Mahasiswa } from '../../mahasiswa/entities/mahasiswa.entity.js';
import { User } from '../../users/entities/user.entity.js';

export enum StatusPeminjaman {
  DIPINJAM = 'dipinjam',
  KEMBALI = 'kembali',
  TERLAMBAT = 'terlambat',
}

@Entity('peminjaman')
export class Peminjaman extends AuditableEntity {
  @PrimaryGeneratedColumn({ name: 'id_peminjaman', type: 'int' })
  id_peminjaman: number;

  @Column({ type: 'char', length: 20 })
  nim: string;

  @Column({ name: 'id_user', type: 'int' })
  id_user: number;

  @Column({ type: 'date' })
  tanggal_pinjam: string;

  @Column({ type: 'date' })
  tanggal_jatuh_tempo: string;

  @Column({ type: 'date', nullable: true })
  tanggal_kembali: string | null;

  @Column({
    type: 'enum',
    enum: StatusPeminjaman,
    default: StatusPeminjaman.DIPINJAM,
  })
  status: StatusPeminjaman;

  @Column({ type: 'int', default: 0 })
  denda: number;

  @ManyToOne(() => Mahasiswa, (mahasiswa) => mahasiswa.peminjaman, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'nim' })
  mahasiswa: Relation<Mahasiswa>;

  @ManyToOne(() => User, (user) => user.peminjaman, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'id_user' })
  user: Relation<User>;

  @OneToMany(() => DetailPeminjaman, (detail) => detail.peminjaman, {
    cascade: ['insert'],
  })
  detailPeminjaman: Relation<DetailPeminjaman[]>;
}
