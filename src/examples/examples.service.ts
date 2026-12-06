import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';

@Injectable()
export class ExamplesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateExampleDto) {
    return this.prisma.examples.create({
      data: {
        meaning_id: dto.meaning_id,
        value: dto.value,
        usage: dto.usage,
      },
    });
  }

  async findAll() {
    return this.prisma.examples.findMany({
      include: {
        meaning: true,
      },
    });
  }

  async findOne(id: number) {
    const example = await this.prisma.examples.findUnique({
      where: { id },
      include: {
        meaning: true,
      },
    });

    if (!example) {
      throw new NotFoundException('Example not found');
    }

    return example;
  }

  async update(id: number, dto: UpdateExampleDto) {
    await this.findOne(id);

    return this.prisma.examples.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.examples.delete({
      where: { id },
    });
  }
}