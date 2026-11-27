import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMeDto {
  @IsString()
  @IsNotEmpty()
  display_name: string;
}
