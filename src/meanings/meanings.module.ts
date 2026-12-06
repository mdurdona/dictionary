import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { MeaningsController } from './meanings.controller';
import { MeaningsService } from './meanings.service';

@Module({
  imports: [PrismaModule],
  controllers: [MeaningsController],
  providers: [MeaningsService],
  exports: [MeaningsService],
})
export class MeaningsModule {}