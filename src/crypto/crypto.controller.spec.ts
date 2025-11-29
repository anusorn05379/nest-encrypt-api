import { Test, TestingModule } from '@nestjs/testing';
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';

describe('CryptoController', () => {
  let controller: CryptoController;
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CryptoController],
      providers: [CryptoService],
    }).compile();

    controller = module.get<CryptoController>(CryptoController);
    service = module.get<CryptoService>(CryptoService);
    service.onModuleInit();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('encrypt', () => {
    it('should encrypt successfully', () => {
      const result = controller.encrypt({ payload: 'hello' });
      expect(result.successful).toBe(true);
      expect(result.data).not.toBeNull();
      expect(result.data?.data1).toBeDefined();
    });

    it('should return error when service fails', () => {
      jest.spyOn(service, 'encrypt').mockImplementation(() => {
        throw new Error('fail');
      });
      const result = controller.encrypt({ payload: 'test' });
      expect(result.successful).toBe(false);
      expect(result.error_code).toBe('ENCRYPTION_ERROR');
    });

    it('should handle empty payload', () => {
      const result = controller.encrypt({ payload: '' });
      expect(result.successful).toBe(true);
    });
  });

  describe('decrypt', () => {
    it('should decrypt successfully', () => {
      const enc = service.encrypt('hello');
      const result = controller.decrypt({ data1: enc.data1, data2: enc.data2 });
      expect(result.successful).toBe(true);
      expect(result.data?.payload).toBe('hello');
    });

    it('should return error on invalid data', () => {
      const result = controller.decrypt({ data1: 'bad', data2: 'data' });
      expect(result.successful).toBe(false);
      expect(result.error_code).toBe('DECRYPTION_ERROR');
    });

    it('should round-trip correctly', () => {
      const text = 'สวัสดี test';
      const enc = controller.encrypt({ payload: text });
      const dec = controller.decrypt({ data1: enc.data!.data1, data2: enc.data!.data2 });
      expect(dec.data?.payload).toBe(text);
    });
  });
});
