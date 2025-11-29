import { Injectable, OnModuleInit } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class CryptoService implements OnModuleInit {
  private publicKey: string;
  private privateKey: string;

  // สร้าง key pair ตอน service start
  onModuleInit() {
    const keyPair = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    this.publicKey = keyPair.publicKey;
    this.privateKey = keyPair.privateKey;
  }

  // encrypt แล้วแบ่งเป็น 2 ส่วน
  encrypt(payload: string): { data1: string; data2: string } {
    const buffer = Buffer.from(payload, 'utf8');
    const encrypted = crypto.publicEncrypt(
      {
        key: this.publicKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      buffer,
    );

    const base64 = encrypted.toString('base64');
    const mid = Math.ceil(base64.length / 2);
    
    return {
      data1: base64.slice(0, mid),
      data2: base64.slice(mid),
    };
  }

  // รวม data1 + data2 แล้ว decrypt
  decrypt(data1: string, data2: string): string {
    const encrypted = Buffer.from(data1 + data2, 'base64');
    const decrypted = crypto.privateDecrypt(
      {
        key: this.privateKey,
        padding: crypto.constants.RSA_PKCS1_OAEP_PADDING,
        oaepHash: 'sha256',
      },
      encrypted,
    );
    return decrypted.toString('utf8');
  }

  getPublicKey(): string {
    return this.publicKey;
  }
}
