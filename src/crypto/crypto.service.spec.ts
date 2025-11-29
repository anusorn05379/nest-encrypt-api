import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CryptoService],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
    service.onModuleInit();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('encrypt', () => {
    it('should return data1 and data2', () => {
      const result = service.encrypt('Hello World');
      expect(result.data1).toBeDefined();
      expect(result.data2).toBeDefined();
      expect(result.data1.length).toBeGreaterThan(0);
    });

    it('should produce different output for different input', () => {
      const r1 = service.encrypt('test1');
      const r2 = service.encrypt('test2');
      expect(r1.data1 + r1.data2).not.toBe(r2.data1 + r2.data2);
    });

    it('should handle empty string', () => {
      const result = service.encrypt('');
      expect(result.data1).toBeDefined();
    });

    it('should handle special characters', () => {
      const payload = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`"\'\\';
      const result = service.encrypt(payload);

      expect(result).toHaveProperty('data1');
      expect(result).toHaveProperty('data2');
    });

    it('should handle unicode', () => {
      const result = service.encrypt('สวัสดี 你好');
      expect(result.data1).toBeDefined();
    });
  });

  describe('decrypt', () => {
    it('should decrypt back to original', () => {
      const text = 'Hello World';
      const enc = service.encrypt(text);
      const dec = service.decrypt(enc.data1, enc.data2);
      expect(dec).toBe(text);
    });

    it('should work with long text', () => {
      const text = 'A'.repeat(100);
      const enc = service.encrypt(text);
      expect(service.decrypt(enc.data1, enc.data2)).toBe(text);
    });

    it('should work with unicode', () => {
      const text = 'สวัสดี 你好';
      const enc = service.encrypt(text);
      expect(service.decrypt(enc.data1, enc.data2)).toBe(text);
    });

    it('should throw on invalid data', () => {
      expect(() => service.decrypt('bad', 'data')).toThrow();
    });

    it('should throw on tampered data', () => {
      const enc = service.encrypt('test');
      expect(() => service.decrypt(enc.data1 + 'x', enc.data2)).toThrow();
    });
  });

  describe('getPublicKey', () => {
    it('should return PEM format key', () => {
      const key = service.getPublicKey();
      expect(key).toContain('BEGIN PUBLIC KEY');
    });
  });
});
