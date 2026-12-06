import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
import { PronunciationsService } from './pronunciations.service';
import { CreatePronunciationDto } from './dto/create-pronunciation.dto';
import { UpdatePronunciationDto } from './dto/update-pronunciation.dto';

@Controller('pronunciations')
export class PronunciationsController {
  constructor(private readonly service: PronunciationsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('audio'))
  create(
    @Body() dto: CreatePronunciationDto,
    @UploadedFile() audio: Express.Multer.File,
  ) {
    return this.service.create(dto, audio);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('audio'))
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePronunciationDto,
    @UploadedFile() audio: Express.Multer.File,
  ) {
    return this.service.update(id, dto, audio);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}