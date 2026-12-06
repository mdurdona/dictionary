import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { WordsController } from './words.controller';
import { WordsService } from './words.service';

@Module({
  imports: [PrismaModule],
  controllers: [WordsController],
  providers: [WordsService],
  exports: [WordsService],
})
export class WordsModule {}