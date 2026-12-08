import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateMeDto } from './dto/create-me.dto.js';
import { GetMeDto } from './dto/profile.dto.js';
import { MeService } from './me.service.js';
import { UpdateMeDto } from './dto/update-me.dto.js';

@Controller('me')
export class MeController {
  constructor(private readonly meService: MeService) {}

  @Post('profile')
  @UsePipes(new ValidationPipe()) // 해당 핸들러에 파이프 적용
  create(@Body() createMeDto: CreateMeDto): GetMeDto {
    // return에 도달되었다면, ValidationPipe를 통과했다는 의미이므로, createMeDto는 유효한 값임이 보장된다.
    return this.meService.create(createMeDto);
  }

  @Patch('profile')
  @UsePipes(new ValidationPipe()) // 해당 핸들러에 파이프 적용
  update(
    @Param('id', ParseIntPipe) id: number, // id를 number로 변환하기 위해 ParseIntPipe 사용 (내부에서 직접 Number 형변환 필요없어짐)
    @Body() updateMeDto: UpdateMeDto,
  ): GetMeDto {
    // return에 도달되었다면, ValidationPipe를 통과했다는 의미이므로, createMeDto는 유효한 값임이 보장된다.
    return this.meService.update(id, updateMeDto);
  }
}
