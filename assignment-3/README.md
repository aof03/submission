# Assignment 3 - Transaction Categorizer (TypeScript + OpenAI)

โปรเจกต์นี้เป็นตัวอย่าง **Transaction Categorizer** ด้วย **TypeScript** ใช้ OpenAI API ในการจัดหมวดหมู่ธุรกรรม

## คุณสมบัติ

* จัดหมวดหมู่ธุรกรรมเป็น: `food`, `transport`, `utilities`, `shopping`, `other`
* รองรับ fallback ถ้า API ใช้งานไม่ได้
* ใช้ตัวแปรสภาพแวดล้อมสำหรับ API Key (ไม่ hardcode)
* พร้อมรันด้วย Node.js + ts-node

## เทคโนโลยี

* Node.js
* TypeScript
* OpenAI SDK
* dotenv สำหรับจัดการ Environment Variables

## การติดตั้ง

1. โคลนโปรเจกต์

```bash
git clone <your-repo-url>
cd assignment-3

ติดตั้ง dependencies
npm install

สร้างไฟล์ .env โดยอิงจาก .env.example
cp .env.example .env

จากนั้นเพิ่มค่า OPENAI_API_KEY ของคุณ
OPENAI_API_KEY=sk-xxxxxx

วิธีรันโปรเจกต์
npm run start

ตัวอย่าง output:
"กาแฟ Cafe Amazon" -> food
"เติมน้ำมัน ปตท" -> transport
"ค่าไฟฟ้า" -> utilities
"รองเท้า Nike" -> shopping
"ของขวัญวันเกิด" -> shopping

โครงสร้างไฟล์
src/
 ├─ categorizer.ts   # ฟังก์ชันจัดหมวดหมู่ธุรกรรม
 ├─ index.ts         # ตัวอย่างเรียกใช้งาน categorize()
 └─ .env.example     # ตัวอย่าง environment variables

การปรับแต่ง

เพิ่ม fallback keyword: fallbackCategories ใน categorizer.ts

เปลี่ยน model OpenAI: gpt-4o-mini หรืออื่นๆ

ปรับ temperature, max_tokens ได้ตามต้องการ

เวลาที่ใช้

ประมาณ 1.30 ชั่วโมง