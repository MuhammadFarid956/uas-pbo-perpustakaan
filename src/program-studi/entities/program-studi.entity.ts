import { Column, Entity, OneToMany, PrimaryColumn, type Relation } from 'typeorm';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';
import { Mahasiswa } from '../../mahasiswa/entities/mahasiswa.entity.js';

@Entity('program_studi')
export class ProgramStudi extends AuditableEntity {
  @PrimaryColumn({ name: 'kode_prodi', type: 'char', length: 5 })
  kode_prodi: string;

  @Column({ type: 'varchar', length: 100 })
  nama_prodi: string;

  @OneToMany(() => Mahasiswa, (mahasiswa) => mahasiswa.programStudi)
  mahasiswa: Relation<Mahasiswa[]>;
}
