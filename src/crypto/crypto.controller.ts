import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CryptoService } from './crypto.service';
import { EncryptRequestDto, EncryptResponseDto, DecryptRequestDto, DecryptResponseDto } from './dto';

@ApiTags('Crypto')
@Controller()
export class CryptoController {
  constructor(private cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Encrypt payload' })
  encrypt(@Body() body: EncryptRequestDto): EncryptResponseDto {
    try {
      const result = this.cryptoService.encrypt(body.payload);
      return {
        successful: true,
        error_code: '',
        data: result,
      };
    } catch (err) {
      return {
        successful: false,
        error_code: 'ENCRYPTION_ERROR',
        data: null,
      };
    }
  }

  @Post('get-decrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Decrypt data' })
  decrypt(@Body() body: DecryptRequestDto): DecryptResponseDto {
    try {
      const payload = this.cryptoService.decrypt(body.data1, body.data2);
      return {
        successful: true,
        error_code: '',
        data: { payload },
      };
    } catch (err) {
      return {
        successful: false,
        error_code: 'DECRYPTION_ERROR',
        data: null,
      };
    }
  }
}
