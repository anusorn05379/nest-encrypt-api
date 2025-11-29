import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength } from 'class-validator';

export class EncryptRequestDto {
  @ApiProperty({ example: 'Hello World' })
  @IsString()
  @MaxLength(2000)
  payload: string;
}

export class EncryptDataDto {
  @ApiProperty()
  data1: string;

  @ApiProperty()
  data2: string;
}

export class EncryptResponseDto {
  @ApiProperty()
  successful: boolean;

  @ApiProperty()
  error_code: string;

  @ApiProperty({ type: EncryptDataDto, nullable: true })
  data: EncryptDataDto | null;
}
