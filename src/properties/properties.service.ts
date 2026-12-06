import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';

@Injectable()
export class PropertiesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePropertyDto) {
    return this.prisma.properties.create({
      data: {
        category_id: dto.category_id,
        value: dto.value,
        description: dto.description,
        position: dto.position,
      },
    });
  }

  async findAll() {
    return this.prisma.properties.findMany({
      include: {
        category: true,
      },
    });
  }

  async findOne(id: number) {
    const property = await this.prisma.properties.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!property) {
      throw new NotFoundException('Property not found');
    }

    return property;
  }

  async update(id: number, dto: UpdatePropertyDto) {
    await this.findOne(id);

    return this.prisma.properties.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.properties.delete({
      where: { id },
    });
  }
}