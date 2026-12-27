import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('id', 'en');
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"content" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_content" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"long_description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services_groups_items_locales" (
  	"name" varchar NOT NULL,
  	"price" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_groups_locales" (
  	"category" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_terms_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_faq_locales" (
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "services_locales" (
  	"meta_description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "_posts_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_posts_v" ADD COLUMN "published_locale" "enum__posts_v_published_locale";
  ALTER TABLE "_posts_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "projects_texts" ADD COLUMN "locale" "_locales";
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_groups_items_locales" ADD CONSTRAINT "services_groups_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_groups_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_groups_locales" ADD CONSTRAINT "services_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_terms_locales" ADD CONSTRAINT "services_terms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_terms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faq_locales" ADD CONSTRAINT "services_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_locales_parent_id_idx" ON "projects_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_groups_items_locales_locale_parent_id_unique" ON "services_groups_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_groups_items_locales_parent_id_idx" ON "services_groups_items_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_groups_locales_locale_parent_id_unique" ON "services_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_groups_locales_parent_id_idx" ON "services_groups_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_terms_locales_locale_parent_id_unique" ON "services_terms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_terms_locales_parent_id_idx" ON "services_terms_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_faq_locales_locale_parent_id_unique" ON "services_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_faq_locales_parent_id_idx" ON "services_faq_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_locales_parent_id_idx" ON "services_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "projects_texts_locale_parent" ON "projects_texts" USING btree ("locale","parent_id");

  -- Everything written so far is Indonesian.
  INSERT INTO "posts_locales" ("title", "content", "_locale", "_parent_id") SELECT "title", "content", 'id', "id" FROM "posts";
  INSERT INTO "_posts_v_locales" ("version_title", "version_content", "_locale", "_parent_id") SELECT "version_title", "version_content", 'id', "id" FROM "_posts_v";
  INSERT INTO "projects_locales" ("title", "description", "long_description", "_locale", "_parent_id") SELECT "title", "description", "long_description", 'id', "id" FROM "projects";
  INSERT INTO "services_groups_items_locales" ("name", "price", "_locale", "_parent_id") SELECT "name", "price", 'id', "id" FROM "services_groups_items";
  INSERT INTO "services_groups_locales" ("category", "_locale", "_parent_id") SELECT "category", 'id', "id" FROM "services_groups";
  INSERT INTO "services_terms_locales" ("text", "_locale", "_parent_id") SELECT "text", 'id', "id" FROM "services_terms";
  INSERT INTO "services_faq_locales" ("question", "answer", "_locale", "_parent_id") SELECT "question", "answer", 'id', "id" FROM "services_faq";
  INSERT INTO "services_locales" ("meta_description", "_locale", "_parent_id") SELECT "meta_description", 'id', "id" FROM "services";
  UPDATE "projects_texts" SET "locale" = 'id' WHERE "path" = 'features';

  -- The old columns stay for now, unused, so the previous version of the site keeps working
  -- while this one is being deployed. A later migration can drop them.
  ALTER TABLE "projects" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "projects" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "projects" ALTER COLUMN "long_description" DROP NOT NULL;
  ALTER TABLE "services_groups_items" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "services_groups_items" ALTER COLUMN "price" DROP NOT NULL;
  ALTER TABLE "services_groups" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "services_terms" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "services_faq" ALTER COLUMN "question" DROP NOT NULL;
  ALTER TABLE "services_faq" ALTER COLUMN "answer" DROP NOT NULL;
  ALTER TABLE "services" ALTER COLUMN "meta_description" DROP NOT NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`

  -- Back to one language: the Indonesian text returns, translations are lost.
  UPDATE "posts" SET "title" = l."title", "content" = l."content" FROM "posts_locales" l WHERE l."_parent_id" = "posts"."id" AND l."_locale" = 'id';
  UPDATE "_posts_v" SET "version_title" = l."version_title", "version_content" = l."version_content" FROM "_posts_v_locales" l WHERE l."_parent_id" = "_posts_v"."id" AND l."_locale" = 'id';
  UPDATE "projects" SET "title" = l."title", "description" = l."description", "long_description" = l."long_description" FROM "projects_locales" l WHERE l."_parent_id" = "projects"."id" AND l."_locale" = 'id';
  UPDATE "services_groups_items" SET "name" = l."name", "price" = l."price" FROM "services_groups_items_locales" l WHERE l."_parent_id" = "services_groups_items"."id" AND l."_locale" = 'id';
  UPDATE "services_groups" SET "category" = l."category" FROM "services_groups_locales" l WHERE l."_parent_id" = "services_groups"."id" AND l."_locale" = 'id';
  UPDATE "services_terms" SET "text" = l."text" FROM "services_terms_locales" l WHERE l."_parent_id" = "services_terms"."id" AND l."_locale" = 'id';
  UPDATE "services_faq" SET "question" = l."question", "answer" = l."answer" FROM "services_faq_locales" l WHERE l."_parent_id" = "services_faq"."id" AND l."_locale" = 'id';
  UPDATE "services" SET "meta_description" = l."meta_description" FROM "services_locales" l WHERE l."_parent_id" = "services"."id" AND l."_locale" = 'id';
  DELETE FROM "projects_texts" WHERE "locale" = 'en';
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "projects_locales" CASCADE;
  DROP TABLE "services_groups_items_locales" CASCADE;
  DROP TABLE "services_groups_locales" CASCADE;
  DROP TABLE "services_terms_locales" CASCADE;
  DROP TABLE "services_faq_locales" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP INDEX "_posts_v_snapshot_idx";
  DROP INDEX "_posts_v_published_locale_idx";
  DROP INDEX "_posts_v_autosave_idx";
  DROP INDEX "projects_texts_locale_parent";
  ALTER TABLE "projects" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "projects" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "projects" ALTER COLUMN "long_description" SET NOT NULL;
  ALTER TABLE "services_groups_items" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "services_groups_items" ALTER COLUMN "price" SET NOT NULL;
  ALTER TABLE "services_groups" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "services_terms" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "services_faq" ALTER COLUMN "question" SET NOT NULL;
  ALTER TABLE "services_faq" ALTER COLUMN "answer" SET NOT NULL;
  ALTER TABLE "services" ALTER COLUMN "meta_description" SET NOT NULL;
  ALTER TABLE "_posts_v" DROP COLUMN "snapshot";
  ALTER TABLE "_posts_v" DROP COLUMN "published_locale";
  ALTER TABLE "_posts_v" DROP COLUMN "autosave";
  ALTER TABLE "projects_texts" DROP COLUMN "locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__posts_v_published_locale";`)
}
