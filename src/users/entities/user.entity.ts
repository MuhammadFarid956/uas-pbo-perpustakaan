import * as bcrypt from 'bcrypt';
import {
  BeforeInsert,
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { AuditableEntity } from '../../common/entities/auditable.entity.js';
import { Peminjaman } from '../../peminjaman/entities/peminjaman.entity.js';

@Entity('user')
export class User extends AuditableEntity {
  @PrimaryGeneratedColumn({ name: 'id_user', type: 'int' })
  id_user: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  username: string;

  @Column({ type: 'varchar', length: 100 })
  nama: string;

  // select: false mencegah hash password ikut terbaca pada query GET biasa
  @Column({ type: 'varchar', length: 255, select: false })
  password: string;

  @OneToMany(() => Peminjaman, (peminjaman) => peminjaman.user)
  peminjaman: Relation<Peminjaman[]>;

  @BeforeInsert()
  async hashPassword(): Promise<void> {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}
