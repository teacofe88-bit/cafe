import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1776580956687 implements MigrationInterface {
    name = 'Init1776580956687'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "user" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "phone" character varying NOT NULL, "password" character varying NOT NULL, "agentCode" character varying NOT NULL, "shopName" character varying NOT NULL, "status" character varying NOT NULL DEFAULT 'pending', "role" character varying NOT NULL DEFAULT 'user', CONSTRAINT "UQ_8e1f623798118e629b46a9e6299" UNIQUE ("phone"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "user"`);
    }

}
