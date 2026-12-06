import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePronunciationCategoryDto } from './dto/create-pronunciation-category.dto';
import { UpdatePronunciationCategoryDto } from './dto/update-pronunciation-category.dto';

@Injectable()
export class PronunciationCategoriesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePronunciationCategoryDto) {
    return this.prisma.pronunciationCategories.create({
      data: {
        name: dto.name,
      },
    });
  }

  async findAll() {
    return this.prisma.pronunciationCategories.findMany({
      include: {
        pronunciations: true,
      },
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.pronunciationCategories.findUnique({
      where: { id },
      include: {
        pronunciations: true,
      },
    });

    if (!category) {
      throw new NotFoundException('Pronunciation category not found');
    }

    return category;
  }

  async update(id: number, dto: UpdatePronunciationCategoryDto) {
    await this.findOne(id);

    return this.prisma.pronunciationCategories.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.pronunciationCategories.delete({
      where: { id },
    });
  }
}