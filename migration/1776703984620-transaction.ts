import { MigrationInterface, QueryRunner } from "typeorm";

export class Transaction1776703984620 implements MigrationInterface {
    name = 'Transaction1776703984620'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "transaction" ("id" SERIAL NOT NULL, "date" TIMESTAMP NOT NULL DEFAULT now(), "totalCount" integer NOT NULL, "totalAmount" double precision NOT NULL, "items" jsonb NOT NULL, "userId" integer NOT NULL, CONSTRAINT "PK_89eadb93a89810556e1cbcd6ab9" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "transaction"`);
    }

}
