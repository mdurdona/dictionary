import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import 'multer';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';
import { mkdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { randomUUID } from 'node:crypto';

@Injectable()
export class PronunciationsService {
  constructor(private prisma: PrismaService) {}

  private async saveAudio(audio: Express.Multer.File) {
    if (!audio) {
      throw new BadRequestException('Audio file is required');
    }

    if (!audio.mimetype.startsWith('audio/')) {
      throw new BadRequestException('Only audio files are allowed');
    }

    const folder = 'uploads/audio';

    await mkdir(folder, { recursive: true });

    const fileName = `${randomUUID()}${extname(audio.originalname)}`;
    const filePath = `${folder}/${fileName}`;

    await writeFile(filePath, audio.buffer);

    return filePath;
  }

  async create(dto: CreatePronunciationDto, audio: Express.Multer.File) {
    const audioPath = await this.saveAudio(audio);

    return this.prisma.pronunciations.create({
      data: {
        word_id: Number(dto.word_id),
        category_id: Number(dto.category_id),
        audio_path: audioPath,
      },
      include: {
        word: true,
        category: true,
      },
    });
  }

  async findAll() {
    return this.prisma.pronunciations.findMany({
      include: {
        word: true,
        category: true,
      },
    });
  }

  async findOne(id: number) {
    const pronunciation = await this.prisma.pronunciations.findUnique({
      where: { id },
      include: {
        word: true,
        category: true,
      },
    });

    if (!pronunciation) {
      throw new NotFoundException('Pronunciation not found');
    }

    return pronunciation;
  }

  async update(
    id: number,
    dto: UpdatePronunciationDto,
    audio?: Express.Multer.File,
  ) {
    await this.findOne(id);

    const data: {
      word_id: number;
      category_id: number;
      audio_path?: string;
    } = {
      word_id: Number(dto.word_id),
      category_id: Number(dto.category_id),
    };

    if (audio) {
      data.audio_path = await this.saveAudio(audio);
    }

    return this.prisma.pronunciations.update({
      where: { id },
      data,
      include: {
        word: true,
        category: true,
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.pronunciations.delete({
      where: { id },
    });
  }
}