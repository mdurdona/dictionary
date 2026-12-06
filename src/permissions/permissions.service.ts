import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePermissionDto } from './dto/create-permission.dto';

@Injectable()
export class PermissionsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePermissionDto) {
    return this.prisma.permissions.create({
      data: {
        resource: dto.resource,
        action: dto.action,
        description: dto.description,
      },
    });
  }

  async findAll() {
    return this.prisma.permissions.findMany();
  }
}