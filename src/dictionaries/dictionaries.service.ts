import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDictionaryDto } from './dto/create-dictionary.dto';
import { UpdateDictionaryDto } from './dto/update-dictionary.dto';

@Injectable()
export class DictionariesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateDictionaryDto) {
    return this.prisma.dictionaries.create({
      data: {
        title: dto.title,
        description: dto.description,
        source_language_id: dto.source_language_id,
        target_language_id: dto.target_language_id,
        is_active: dto.is_active,
      },
    });
  }

  async findAll() {
    return this.prisma.dictionaries.findMany({
      include: {
        sourceLanguage: true,
        targetLanguage: true,
      },
    });
  }

  async findOne(id: number) {
    const dictionary = await this.prisma.dictionaries.findUnique({
      where: { id },
      include: {
        sourceLanguage: true,
        targetLanguage: true,
      },
    });

    if (!dictionary) {
      throw new NotFoundException('Dictionary not found');
    }

    return dictionary;
  }

  async update(id: number, dto: UpdateDictionaryDto) {
    await this.findOne(id);

    return this.prisma.dictionaries.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.dictionaries.delete({
      where: { id },
    });
  }
}