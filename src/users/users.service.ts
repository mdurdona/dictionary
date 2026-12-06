import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

    async create(dto: CreateUserDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.prisma.users.create({
        data: {
        username: dto.username,
        first_name: dto.first_name,
        last_name: dto.last_name,
        gender: dto.gender,
        birth_date: new Date(dto.birth_date),
        password: hashedPassword,
        profile_image: dto.profile_image,
        phone_number: dto.phone_number,
        },
        select: {
        id: true,
        username: true,
        first_name: true,
        last_name: true,
        gender: true,
        birth_date: true,
        profile_image: true,
        phone_number: true,
        },
    });
    }

  async findAll() {
    return this.prisma.users.findMany({
      select: {
        id: true,
        username: true,
        first_name: true,
        last_name: true,
        profile_image: true,
        gender: true,
        birth_date: true,
        phone_number: true,
      },
    });
  }

    async assignRole(userId: number, roleId: number) {
    return this.prisma.userRoles.create({
      data: {
        user_id: userId,
        role_id: roleId,
      },
    });
}
}