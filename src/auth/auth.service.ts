import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.users.findUnique({
      where: {
        username: dto.username,
      },
    });

    if (!user) {
      throw new UnauthorizedException(`Username yoki password noto'g'ri`);
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException(`Username yoki password noto'g'ri`);
    }
    const userWithPermissions = await this.prisma.users.findUnique({
    where: {
        id: user.id,
    },
    include: {
        userRoles: {
        include: {
            role: {
            include: {
                rolePermissions: {
                include: {
                    permission: true,
                },
                },
            },
            },
        },
        },
        userPermissions: {
        include: {
            permission: true,
        },
        },
    },
    });
    if (!userWithPermissions) {
        throw new UnauthorizedException('User topilmadi');
    }

    const rolePermissions = userWithPermissions.userRoles.flatMap(
    (userRole) =>
        userRole.role.rolePermissions.map(
        (rp) => `${rp.permission.resource}:${rp.permission.action}`,
        ),
    );

    const directPermissions = userWithPermissions.userPermissions
    .filter((up) => up.is_allowed)
    .map((up) => `${up.permission.resource}:${up.permission.action}`);

    const deniedPermissions = userWithPermissions.userPermissions
    .filter((up) => !up.is_allowed)
    .map((up) => `${up.permission.resource}:${up.permission.action}`);

    const permissions = [
    ...new Set([
        ...rolePermissions.filter((permission) => !deniedPermissions.includes(permission)),
        ...directPermissions,
    ]),
    ];
    const payload = {
        sub: user.id,
        username: user.username,
        permissions: permissions,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
    access_token,
    user: {
        id: user.id,
        username: user.username,
        first_name: user.first_name,
        last_name: user.last_name,
    },
    permissions,
    };
  }
}