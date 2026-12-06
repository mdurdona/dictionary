import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { PrismaModule } from '../prisma/prisma.module';
import { RolesController } from './roles.controller';

@Module({
  imports: [PrismaModule],
  providers: [RolesService],
  exports: [RolesService],
  controllers: [RolesController],
})
export class RolesModule {}