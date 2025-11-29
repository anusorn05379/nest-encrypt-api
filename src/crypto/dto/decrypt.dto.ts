import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class DecryptRequestDto {
  @ApiProperty({ example: 'abc123' })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({ example: 'xyz789' })
  @IsString()
  @IsNotEmpty()
  data2: string;
}

export class DecryptDataDto {
  @ApiProperty()
  payload: string;
}

export class DecryptResponseDto {
  @ApiProperty()
  successful: boolean;

  @ApiProperty()
  error_code: string;

  @ApiProperty({ type: DecryptDataDto, nullable: true })
  data: DecryptDataDto | null;
}
