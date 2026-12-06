import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLanguageDto } from './dto/create-language.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';

@Injectable()
export class LanguagesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateLanguageDto) {
    return this.prisma.languages.create({
      data: {
        title: dto.title,
        native_title: dto.native_title,
        short_code: dto.short_code,
        is_rtl: dto.is_rtl,
      },
    });
  }

  async findAll() {
    return this.prisma.languages.findMany();
  }

  async findOne(id: number) {
    const language = await this.prisma.languages.findUnique({
      where: { id },
    });

    if (!language) {
      throw new NotFoundException('Language not found');
    }

    return language;
  }

  async update(id: number, dto: UpdateLanguageDto) {
    await this.findOne(id);

    return this.prisma.languages.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.languages.delete({
      where: { id },
    });
  }
}
