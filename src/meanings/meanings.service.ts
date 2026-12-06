import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMeaningDto } from './dto/create-meaning.dto';
import { UpdateMeaningDto } from './dto/update-meaning.dto';

@Injectable()
export class MeaningsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateMeaningDto) {
    return this.prisma.meanings.create({
      data: {
        word_id: dto.word_id,
        short_value: dto.short_value,
        value: dto.value,
        normalized_value: dto.normalized_value,
        notes: dto.notes,
        position: dto.position,
      },
    });
  }

  async findAll() {
    return this.prisma.meanings.findMany({
      include: {
        word: true,
      },
    });
  }

  async findOne(id: number) {
    const meaning = await this.prisma.meanings.findUnique({
      where: { id },
      include: {
        word: true,
      },
    });

    if (!meaning) {
      throw new NotFoundException('Meaning not found');
    }

    return meaning;
  }

  async update(id: number, dto: UpdateMeaningDto) {
    await this.findOne(id);

    return this.prisma.meanings.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.meanings.delete({
      where: { id },
    });
  }
}