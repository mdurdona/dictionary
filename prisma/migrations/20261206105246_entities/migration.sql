-- CreateEnum
CREATE TYPE "CefrLevel" AS ENUM ('a1', 'a2', 'b1', 'b2', 'c1', 'c2');

-- CreateTable
CREATE TABLE "Languages" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "native_title" VARCHAR(64) NOT NULL,
    "short_code" VARCHAR(8) NOT NULL,
    "is_rtl" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Languages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PartsOfSpeech" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "short_title" VARCHAR(16),
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "PartsOfSpeech_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PropertyCategories" (
    "id" SERIAL NOT NULL,
    "language_id" INTEGER NOT NULL,
    "title" VARCHAR(64) NOT NULL,
    "description" TEXT,
    "is_mutually_exclusive" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "PropertyCategories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PosPropertyCategories" (
    "part_of_speech_id" INTEGER NOT NULL,
    "property_category_id" INTEGER NOT NULL,

    CONSTRAINT "PosPropertyCategories_pkey" PRIMARY KEY ("part_of_speech_id","property_category_id")
);

-- CreateTable
CREATE TABLE "Properties" (
    "id" SERIAL NOT NULL,
    "category_id" INTEGER NOT NULL,
    "value" VARCHAR(64) NOT NULL,
    "description" TEXT,
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Properties_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dictionaries" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" TEXT,
    "source_language_id" INTEGER NOT NULL,
    "target_language_id" INTEGER NOT NULL,
    "word_count" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Dictionaries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Words" (
    "id" SERIAL NOT NULL,
    "dictionary_id" INTEGER NOT NULL,
    "part_of_speech_id" INTEGER NOT NULL,
    "value" VARCHAR(128) NOT NULL,
    "normalized_value" VARCHAR(128) NOT NULL,

    CONSTRAINT "Words_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Meanings" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "short_value" VARCHAR(128),
    "value" TEXT NOT NULL,
    "normalized_value" TEXT,
    "notes" TEXT,
    "cefr_level" "CefrLevel",
    "position" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "Meanings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Examples" (
    "id" SERIAL NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "value" TEXT NOT NULL,
    "usage" TEXT NOT NULL,

    CONSTRAINT "Examples_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MeaningProperties" (
    "meaning_id" INTEGER NOT NULL,
    "property_id" INTEGER NOT NULL,

    CONSTRAINT "MeaningProperties_pkey" PRIMARY KEY ("meaning_id","property_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Languages_title_key" ON "Languages"("title");

-- CreateIndex
CREATE UNIQUE INDEX "Languages_native_title_key" ON "Languages"("native_title");

-- CreateIndex
CREATE UNIQUE INDEX "Languages_short_code_key" ON "Languages"("short_code");

-- CreateIndex
CREATE UNIQUE INDEX "PartsOfSpeech_language_id_title_key" ON "PartsOfSpeech"("language_id", "title");

-- CreateIndex
CREATE UNIQUE INDEX "PropertyCategories_language_id_title_key" ON "PropertyCategories"("language_id", "title");

-- AddForeignKey
ALTER TABLE "PartsOfSpeech" ADD CONSTRAINT "PartsOfSpeech_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PropertyCategories" ADD CONSTRAINT "PropertyCategories_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PosPropertyCategories" ADD CONSTRAINT "PosPropertyCategories_part_of_speech_id_fkey" FOREIGN KEY ("part_of_speech_id") REFERENCES "PartsOfSpeech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PosPropertyCategories" ADD CONSTRAINT "PosPropertyCategories_property_category_id_fkey" FOREIGN KEY ("property_category_id") REFERENCES "PropertyCategories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Properties" ADD CONSTRAINT "Properties_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "PropertyCategories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dictionaries" ADD CONSTRAINT "Dictionaries_source_language_id_fkey" FOREIGN KEY ("source_language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Dictionaries" ADD CONSTRAINT "Dictionaries_target_language_id_fkey" FOREIGN KEY ("target_language_id") REFERENCES "Languages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_dictionary_id_fkey" FOREIGN KEY ("dictionary_id") REFERENCES "Dictionaries"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Words" ADD CONSTRAINT "Words_part_of_speech_id_fkey" FOREIGN KEY ("part_of_speech_id") REFERENCES "PartsOfSpeech"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Meanings" ADD CONSTRAINT "Meanings_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Examples" ADD CONSTRAINT "Examples_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MeaningProperties" ADD CONSTRAINT "MeaningProperties_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "Meanings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MeaningProperties" ADD CONSTRAINT "MeaningProperties_property_id_fkey" FOREIGN KEY ("property_id") REFERENCES "Properties"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
