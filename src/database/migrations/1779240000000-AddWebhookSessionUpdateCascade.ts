import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Adds `ON UPDATE CASCADE` to the `webhooks.sessionId` foreign key.
 *
 * Why this is needed:
 *   Sessions now support editing their primary key (`id`). When a session id is
 *   changed we must repoint every related row. The `messages` and `audit_logs`
 *   tables reference `sessionId` without a FK constraint, so they are updated
 *   manually. The `webhooks` table has a FK to `sessions(id)` which was created
 *   as `ON UPDATE NO ACTION`. With `ON UPDATE CASCADE` the database repoints
 *   webhook rows automatically when the parent session id changes, avoiding a
 *   foreign-key violation during the update.
 *
 *   No-op on SQLite: the SQLite schema was created without this FK.
 */
export class AddWebhookSessionUpdateCascade1779240000000 implements MigrationInterface {
  name = 'AddWebhookSessionUpdateCascade1779240000000';

  private readonly fkName = 'FK_d209715bb62b12255e825580af6';

  public async up(queryRunner: QueryRunner): Promise<void> {
    if (queryRunner.connection.options.type !== 'postgres') return;

    await queryRunner.query(`ALTER TABLE "webhooks" DROP CONSTRAINT "${this.fkName}"`);
    await queryRunner.query(
      `ALTER TABLE "webhooks" ADD CONSTRAINT "${this.fkName}" ` +
        `FOREIGN KEY ("sessionId") REFERENCES "sessions" ("id") ` +
        `ON DELETE CASCADE ON UPDATE CASCADE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    if (queryRunner.connection.options.type !== 'postgres') return;

    await queryRunner.query(`ALTER TABLE "webhooks" DROP CONSTRAINT "${this.fkName}"`);
    await queryRunner.query(
      `ALTER TABLE "webhooks" ADD CONSTRAINT "${this.fkName}" ` +
        `FOREIGN KEY ("sessionId") REFERENCES "sessions" ("id") ` +
        `ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
