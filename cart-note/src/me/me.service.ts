import { Injectable } from '@nestjs/common';
import { CreateMeDto } from './dto/create-me.dto.js';
import { GetMeDto } from './dto/profile.dto.js';

@Injectable()
export class MeService {
  create(payload: CreateMeDto): GetMeDto {
    return {
      user_id: 'user_id',
      display_name: payload.display_name,
      created_at: new Date().toISOString(),
    };
  }
}
