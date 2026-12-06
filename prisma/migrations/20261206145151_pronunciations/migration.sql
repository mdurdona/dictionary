-- CreateTable
CREATE TABLE "PronunciationCategories" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(128) NOT NULL,

    CONSTRAINT "PronunciationCategories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pronunciations" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "category_id" INTEGER NOT NULL,
    "audio_path" TEXT NOT NULL,

    CONSTRAINT "Pronunciations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PronunciationCategories_name_key" ON "PronunciationCategories"("name");

-- AddForeignKey
ALTER TABLE "Pronunciations" ADD CONSTRAINT "Pronunciations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "Words"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pronunciations" ADD CONSTRAINT "Pronunciations_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "PronunciationCategories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
