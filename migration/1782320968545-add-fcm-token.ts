import { MigrationInterface, QueryRunner } from "typeorm";

export class AddFcmToken1782320968545 implements MigrationInterface {
    name = 'AddFcmToken1782320968545'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ADD "fcmToken" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "fcmToken"`);
    }

}
