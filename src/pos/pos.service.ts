import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePosDto } from './dto/create-pos.dto';
import { UpdatePosDto } from './dto/update-pos.dto';

@Injectable()
export class PosService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePosDto) {
    return this.prisma.partsOfSpeech.create({
      data: {
        language_id: dto.language_id,
        title: dto.title,
        short_title: dto.short_title,
        description: dto.description,
        position: dto.position,
      },
    });
  }

  async findAll() {
    return this.prisma.partsOfSpeech.findMany({
      include: {
        language: true,
      },
    });
  }

  async findOne(id: number) {
    const pos = await this.prisma.partsOfSpeech.findUnique({
      where: { id },
      include: {
        language: true,
      },
    });

    if (!pos) {
      throw new NotFoundException('POS not found');
    }

    return pos;
  }

  async update(id: number, dto: UpdatePosDto) {
    await this.findOne(id);

    return this.prisma.partsOfSpeech.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.partsOfSpeech.delete({
      where: { id },
    });
  }
}
