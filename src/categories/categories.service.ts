import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCategoryDto) {
    return this.prisma.propertyCategories.create({
      data: {
        language_id: dto.language_id,
        title: dto.title,
        description: dto.description,
        is_mutually_exclusive: dto.is_mutually_exclusive,
        position: dto.position,
      },
    });
  }

  async findAll() {
    return this.prisma.propertyCategories.findMany({
      include: {
        language: true,
      },
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.propertyCategories.findUnique({
      where: { id },
      include: {
        language: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Category not found');
    }

    return category;
  }

  async update(id: number, dto: UpdateCategoryDto) {
    await this.findOne(id);

    return this.prisma.propertyCategories.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.propertyCategories.delete({
      where: { id },
    });
  }
}