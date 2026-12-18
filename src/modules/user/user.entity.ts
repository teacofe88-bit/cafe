import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  phone!: string;

  @Column()
  password!: string;

  @Column()
  agentCode!: string;

  @Column()
  shopName!: string;

  @Column({ default: "pending" })
  status!: string;

  @Column({ default: "user" })
  role!: string;

  @Column({ nullable: true })
  fcmToken?: string;
}