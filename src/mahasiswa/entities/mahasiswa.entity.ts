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
import { Peminjaman } from '../../peminjaman/entities/peminjaman.entity.js';
import { ProgramStudi } from '../../program-studi/entities/program-studi.entity.js';

@Entity('mahasiswa')
export class Mahasiswa extends AuditableEntity {
  @PrimaryColumn({ type: 'char', length: 20 })
  nim: string;

  @Column({ type: 'varchar', length: 100 })
  nama: string;

  @Column({ type: 'varchar', length: 255 })
  alamat: string;

  @Column({ name: 'kode_prodi', type: 'char', length: 5 })
  kode_prodi: string;

  @ManyToOne(() => ProgramStudi, (ps) => ps.mahasiswa, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'kode_prodi' })
  programStudi: Relation<ProgramStudi>;

  @OneToMany(() => Peminjaman, (peminjaman) => peminjaman.mahasiswa)
  peminjaman: Relation<Peminjaman[]>;
}
