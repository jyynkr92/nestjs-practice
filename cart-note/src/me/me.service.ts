import { Injectable } from '@nestjs/common';
import { CreateMeDto } from './dto/create-me.dto.js';
import { GetMeDto } from './dto/profile.dto.js';
import { UpdateMeDto } from './dto/update-me.dto.js';

@Injectable()
export class MeService {
  create(payload: CreateMeDto): GetMeDto {
    return {
      user_id: 1,
      display_name: payload.display_name,
      created_at: new Date().toISOString(),
    };
  }

  update(id: number, payload: UpdateMeDto): GetMeDto {
    return {
      user_id: id,
      display_name: payload.display_name,
      created_at: new Date().toISOString(),
    };
  }
}
