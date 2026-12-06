import { Module } from '@nestjs/common';
import { PronunciationCategoriesController } from './pronunciation-categories.controller';
import { PronunciationCategoriesService } from './pronunciation-categories.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PronunciationCategoriesController],
  providers: [PronunciationCategoriesService],
})
export class PronunciationCategoriesModule {}