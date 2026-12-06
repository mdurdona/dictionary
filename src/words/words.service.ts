import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWordDto } from './dto/create-word.dto';
import { UpdateWordDto } from './dto/update-word.dto';

@Injectable()
export class WordsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateWordDto) {
    return this.prisma.words.create({
      data: {
        dictionary_id: dto.dictionary_id,
        part_of_speech_id: dto.part_of_speech_id,
        value: dto.value,
        normalized_value: dto.normalized_value,
      },
    });
  }

  async findAll() {
    return this.prisma.words.findMany({
      include: {
        dictionary: true,
        partOfSpeech: true,
      },
    });
  }

  async findOne(id: number) {
    const word = await this.prisma.words.findUnique({
      where: { id },
      include: {
        dictionary: true,
        partOfSpeech: true,
      },
    });

    if (!word) {
      throw new NotFoundException('Word not found');
    }

    return word;
  }

  async update(id: number, dto: UpdateWordDto) {
    await this.findOne(id);

    return this.prisma.words.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.words.delete({
      where: { id },
    });
  }
}