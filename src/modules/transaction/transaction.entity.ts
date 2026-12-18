import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  date!: Date;

  @Column()
  totalCount!: number;

  @Column("float")
  totalAmount!: number;

  @Column("jsonb")
  items!: any;

  @Column()
  userId!: number;
}
