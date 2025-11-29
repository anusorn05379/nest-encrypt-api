# NestJS Encrypt API

REST API สำหรับ encrypt/decrypt ข้อมูลด้วย RSA

## วิธีใช้งาน

```bash
# ติดตั้ง
npm install

# รัน dev
npm run start:dev

# รัน test
npm test
```

Server จะรันที่ http://localhost:3000

## Swagger

เข้าดู API docs ได้ที่: http://localhost:3000/api-docs

## API

### POST /get-encrypt-data

```json
// Request
{ "payload": "ข้อความที่ต้องการ encrypt (0-2000 ตัวอักษร)" }

// Response
{
  "successful": true,
  "error_code": "",
  "data": { "data1": "...", "data2": "..." }
}
```

### POST /get-decrypt-data

```json
// Request
{ "data1": "...", "data2": "..." }

// Response
{
  "successful": true,
  "error_code": "",
  "data": { "payload": "ข้อความที่ decrypt แล้ว" }
}
```

## โครงสร้างโปรเจค

```
src/
├── main.ts
├── app.module.ts
└── crypto/
    ├── crypto.module.ts
    ├── crypto.controller.ts
    ├── crypto.service.ts
    ├── crypto.controller.spec.ts
    ├── crypto.service.spec.ts
    └── dto/
        ├── encrypt.dto.ts
        └── decrypt.dto.ts
```
