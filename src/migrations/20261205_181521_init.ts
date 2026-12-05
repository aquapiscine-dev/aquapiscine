import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_sursa" AS ENUM('configurator-piscina', 'contact', 'altul');
  CREATE TYPE "public"."enum_leads_status" AS ENUM('nou', 'in-lucru', 'oferta-trimisa', 'castigat', 'pierdut');
  CREATE TYPE "public"."enum_comenzi_livrare_tip" AS ENUM('curier', 'paletizat', 'ridicare');
  CREATE TYPE "public"."enum_comenzi_plata" AS ENUM('card', 'transfer', 'ramburs');
  CREATE TYPE "public"."enum_comenzi_status_comanda" AS ENUM('asteptare-plata', 'plătită', 'in-procesare', 'expediata', 'livrata', 'anulata');
  CREATE TYPE "public"."enum_comenzi_status_plata" AS ENUM('neplatita', 'platita', 'rambursata', 'esuata');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "categorii" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"parent_id" integer,
  	"image_url" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"legacy_path" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "branduri" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"logo_url" varchar,
  	"legacy_path" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "produse_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "produse" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"sku" varchar,
  	"legacy_path" varchar,
  	"price" numeric NOT NULL,
  	"sale_price" numeric,
  	"stock" numeric DEFAULT 0,
  	"greutate" numeric,
  	"in_stock" boolean DEFAULT true,
  	"availability" varchar,
  	"brand_id" integer,
  	"category_id" integer,
  	"short_description" varchar,
  	"description" jsonb,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_og_image" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nume" varchar NOT NULL,
  	"telefon" varchar,
  	"email" varchar NOT NULL,
  	"sursa" "enum_leads_sursa" DEFAULT 'altul' NOT NULL,
  	"configuratie" jsonb,
  	"mesaj" varchar,
  	"consultanta" boolean,
  	"status" "enum_leads_status" DEFAULT 'nou',
  	"notite" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "comenzi" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"numar_comanda" varchar NOT NULL,
  	"client_id" integer,
  	"nume" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"telefon" varchar,
  	"produse" jsonb NOT NULL,
  	"subtotal" numeric NOT NULL,
  	"cost_livrare" numeric DEFAULT 0,
  	"total" numeric NOT NULL,
  	"livrare_tip" "enum_comenzi_livrare_tip" NOT NULL,
  	"livrare_adresa" varchar,
  	"livrare_bloc" varchar,
  	"livrare_apartament" varchar,
  	"livrare_oras" varchar,
  	"livrare_judet" varchar,
  	"livrare_cod_postal" varchar,
  	"livrare_service_id" numeric,
  	"livrare_curier" varchar,
  	"livrare_greutate" numeric,
  	"livrare_awb" varchar,
  	"livrare_colet_status" varchar,
  	"facturare_pe_firma" boolean,
  	"facturare_denumire" varchar,
  	"facturare_cui" varchar,
  	"facturare_adresa" varchar,
  	"facturare_judet" varchar,
  	"facturare_cod_postal" varchar,
  	"facturare_registru_comert" varchar,
  	"facturare_iban" varchar,
  	"plata" "enum_comenzi_plata" DEFAULT 'card' NOT NULL,
  	"status_comanda" "enum_comenzi_status_comanda" DEFAULT 'asteptare-plata',
  	"status_plata" "enum_comenzi_status_plata" DEFAULT 'neplatita',
  	"notite" varchar,
  	"nota_client" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "clienti" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nume" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"telefon" varchar,
  	"parola_hash" varchar,
  	"adresa_implicita_adresa" varchar,
  	"adresa_implicita_bloc" varchar,
  	"adresa_implicita_apartament" varchar,
  	"adresa_implicita_oras" varchar,
  	"adresa_implicita_judet" varchar,
  	"adresa_implicita_cod_postal" varchar,
  	"facturare_pe_firma" boolean,
  	"facturare_denumire" varchar,
  	"facturare_cui" varchar,
  	"facturare_adresa" varchar,
  	"facturare_judet" varchar,
  	"facturare_cod_postal" varchar,
  	"facturare_registru_comert" varchar,
  	"facturare_iban" varchar,
  	"newsletter" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"categorii_id" integer,
  	"branduri_id" integer,
  	"produse_id" integer,
  	"media_id" integer,
  	"leads_id" integer,
  	"comenzi_id" integer,
  	"clienti_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categorii" ADD CONSTRAINT "categorii_parent_id_categorii_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categorii"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "produse_gallery" ADD CONSTRAINT "produse_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "produse_gallery" ADD CONSTRAINT "produse_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."produse"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "produse" ADD CONSTRAINT "produse_brand_id_branduri_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."branduri"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "produse" ADD CONSTRAINT "produse_category_id_categorii_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categorii"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "comenzi" ADD CONSTRAINT "comenzi_client_id_clienti_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clienti"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categorii_fk" FOREIGN KEY ("categorii_id") REFERENCES "public"."categorii"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_branduri_fk" FOREIGN KEY ("branduri_id") REFERENCES "public"."branduri"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_produse_fk" FOREIGN KEY ("produse_id") REFERENCES "public"."produse"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_comenzi_fk" FOREIGN KEY ("comenzi_id") REFERENCES "public"."comenzi"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clienti_fk" FOREIGN KEY ("clienti_id") REFERENCES "public"."clienti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "categorii_slug_idx" ON "categorii" USING btree ("slug");
  CREATE INDEX "categorii_parent_idx" ON "categorii" USING btree ("parent_id");
  CREATE INDEX "categorii_updated_at_idx" ON "categorii" USING btree ("updated_at");
  CREATE INDEX "categorii_created_at_idx" ON "categorii" USING btree ("created_at");
  CREATE UNIQUE INDEX "branduri_slug_idx" ON "branduri" USING btree ("slug");
  CREATE INDEX "branduri_updated_at_idx" ON "branduri" USING btree ("updated_at");
  CREATE INDEX "branduri_created_at_idx" ON "branduri" USING btree ("created_at");
  CREATE INDEX "produse_gallery_order_idx" ON "produse_gallery" USING btree ("_order");
  CREATE INDEX "produse_gallery_parent_id_idx" ON "produse_gallery" USING btree ("_parent_id");
  CREATE INDEX "produse_gallery_image_idx" ON "produse_gallery" USING btree ("image_id");
  CREATE INDEX "produse_slug_idx" ON "produse" USING btree ("slug");
  CREATE INDEX "produse_sku_idx" ON "produse" USING btree ("sku");
  CREATE UNIQUE INDEX "produse_legacy_path_idx" ON "produse" USING btree ("legacy_path");
  CREATE INDEX "produse_brand_idx" ON "produse" USING btree ("brand_id");
  CREATE INDEX "produse_category_idx" ON "produse" USING btree ("category_id");
  CREATE INDEX "produse_updated_at_idx" ON "produse" USING btree ("updated_at");
  CREATE INDEX "produse_created_at_idx" ON "produse" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE UNIQUE INDEX "comenzi_numar_comanda_idx" ON "comenzi" USING btree ("numar_comanda");
  CREATE INDEX "comenzi_client_idx" ON "comenzi" USING btree ("client_id");
  CREATE INDEX "comenzi_email_idx" ON "comenzi" USING btree ("email");
  CREATE INDEX "comenzi_updated_at_idx" ON "comenzi" USING btree ("updated_at");
  CREATE INDEX "comenzi_created_at_idx" ON "comenzi" USING btree ("created_at");
  CREATE UNIQUE INDEX "clienti_email_idx" ON "clienti" USING btree ("email");
  CREATE INDEX "clienti_updated_at_idx" ON "clienti" USING btree ("updated_at");
  CREATE INDEX "clienti_created_at_idx" ON "clienti" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_categorii_id_idx" ON "payload_locked_documents_rels" USING btree ("categorii_id");
  CREATE INDEX "payload_locked_documents_rels_branduri_id_idx" ON "payload_locked_documents_rels" USING btree ("branduri_id");
  CREATE INDEX "payload_locked_documents_rels_produse_id_idx" ON "payload_locked_documents_rels" USING btree ("produse_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");
  CREATE INDEX "payload_locked_documents_rels_comenzi_id_idx" ON "payload_locked_documents_rels" USING btree ("comenzi_id");
  CREATE INDEX "payload_locked_documents_rels_clienti_id_idx" ON "payload_locked_documents_rels" USING btree ("clienti_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "categorii" CASCADE;
  DROP TABLE "branduri" CASCADE;
  DROP TABLE "produse_gallery" CASCADE;
  DROP TABLE "produse" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "comenzi" CASCADE;
  DROP TABLE "clienti" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_leads_sursa";
  DROP TYPE "public"."enum_leads_status";
  DROP TYPE "public"."enum_comenzi_livrare_tip";
  DROP TYPE "public"."enum_comenzi_plata";
  DROP TYPE "public"."enum_comenzi_status_comanda";
  DROP TYPE "public"."enum_comenzi_status_plata";`)
}
