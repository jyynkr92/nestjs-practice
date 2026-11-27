import {
  Body,
  Controller,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateMeDto } from './dto/create-me.dto.js';
import { GetMeDto } from './dto/profile.dto.js';
import { MeService } from './me.service.js';

@Controller('me')
export class MeController {
  constructor(private readonly meService: MeService) {}

  @Post('profile')
  @UsePipes(new ValidationPipe())
  create(@Body() createMeDto: CreateMeDto): GetMeDto {
    // Implementation for creating a user
    return this.meService.create(createMeDto);
  }
}
