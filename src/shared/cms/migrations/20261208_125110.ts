import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "tournament_table_divisions_subgroups_team_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"team_name" varchar NOT NULL,
  	"score" numeric NOT NULL,
  	"coach_id" integer
  );
  
  CREATE TABLE "tournament_table_divisions_subgroups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"subgroup_name" varchar NOT NULL
  );
  
  CREATE TABLE "tournament_table_divisions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"division_name" varchar NOT NULL
  );
  
  CREATE TABLE "tournament_table" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "photo_albums" ALTER COLUMN "link" DROP DEFAULT;
  ALTER TABLE "coaches" ADD COLUMN "full_name" varchar;
  ALTER TABLE "tournament_table_divisions_subgroups_team_results" ADD CONSTRAINT "tournament_table_divisions_subgroups_team_results_coach_id_coaches_id_fk" FOREIGN KEY ("coach_id") REFERENCES "public"."coaches"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tournament_table_divisions_subgroups_team_results" ADD CONSTRAINT "tournament_table_divisions_subgroups_team_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tournament_table_divisions_subgroups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tournament_table_divisions_subgroups" ADD CONSTRAINT "tournament_table_divisions_subgroups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tournament_table_divisions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tournament_table_divisions" ADD CONSTRAINT "tournament_table_divisions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tournament_table"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "tournament_table_divisions_subgroups_team_results_order_idx" ON "tournament_table_divisions_subgroups_team_results" USING btree ("_order");
  CREATE INDEX "tournament_table_divisions_subgroups_team_results_parent_id_idx" ON "tournament_table_divisions_subgroups_team_results" USING btree ("_parent_id");
  CREATE INDEX "tournament_table_divisions_subgroups_team_results_coach_idx" ON "tournament_table_divisions_subgroups_team_results" USING btree ("coach_id");
  CREATE INDEX "tournament_table_divisions_subgroups_order_idx" ON "tournament_table_divisions_subgroups" USING btree ("_order");
  CREATE INDEX "tournament_table_divisions_subgroups_parent_id_idx" ON "tournament_table_divisions_subgroups" USING btree ("_parent_id");
  CREATE INDEX "tournament_table_divisions_order_idx" ON "tournament_table_divisions" USING btree ("_order");
  CREATE INDEX "tournament_table_divisions_parent_id_idx" ON "tournament_table_divisions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tournament_table_divisions_division_name_idx" ON "tournament_table_divisions" USING btree ("division_name");`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "tournament_table_divisions_subgroups_team_results" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tournament_table_divisions_subgroups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tournament_table_divisions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tournament_table" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "tournament_table_divisions_subgroups_team_results" CASCADE;
  DROP TABLE "tournament_table_divisions_subgroups" CASCADE;
  DROP TABLE "tournament_table_divisions" CASCADE;
  DROP TABLE "tournament_table" CASCADE;
  ALTER TABLE "photo_albums" ALTER COLUMN "link" SET DEFAULT https://zaviflash.wfolio.pro/disk/29-11-2024-like-volley-2-8zmnl7;
  ALTER TABLE "coaches" DROP COLUMN "full_name";`);
}
