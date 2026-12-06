import { Module } from '@nestjs/common';
import { PronunciationsController } from './pronunciations.controller';
import { PronunciationsService } from './pronunciations.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PronunciationsController],
  providers: [PronunciationsService],
})
export class PronunciationsModule {}