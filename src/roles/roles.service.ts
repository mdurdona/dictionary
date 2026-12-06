import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateRoleDto) {
    return this.prisma.roles.create({
      data: {
        title: dto.title,
        description: dto.description,
      },
    });
  }

  async findAll() {
    return this.prisma.roles.findMany();
  }

    async assignPermission(roleId: number, permissionId: number) {
    return this.prisma.rolePermissions.create({
      data: {
        role_id: roleId,
        permission_id: permissionId,
      },
    });
  }
}