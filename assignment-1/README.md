# Transaction API

## ภาพรวมโปรเจกต์

โปรเจกต์นี้เป็น RESTful API สำหรับจัดการข้อมูลธุรกรรม (Transaction) พัฒนาด้วย **Node.js + Express + TypeScript** และใช้ **MongoDB (Mongoose)** เป็นฐานข้อมูล โดยออกแบบตามหลัก CRUD และมี Swagger สำหรับเอกสาร API

โปรเจกต์นี้จัดทำขึ้นเพื่อใช้เป็นผลงานประกอบการสมัครงานสาย **Back-End Developer**

---

## Repository Structure

```
transaction-api/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   │   └── transaction.controller.ts
│   ├── routes/
│   │   └── transaction.routes.ts
│   ├── models/
│   │   └── transaction.model.ts
│   └── swagger/
│       └── swagger.ts
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <repository-url>
cd transaction-api
```

### 2. ติดตั้ง Dependencies

```bash
npm install
```

### 3. ตั้งค่า Environment Variables

สร้างไฟล์ `.env`

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/transaction-api
```

### 4. รัน MongoDB

* ใช้ MongoDB Local หรือ MongoDB Compass
* ตรวจสอบให้แน่ใจว่า MongoDB ทำงานอยู่

### 5. รันโปรเจกต์ (Development)

```bash
npm run dev
```

### 6. เปิด Swagger API Docs

```
http://localhost:3000/api-docs
```

---

## API Features

* Create Transaction
* Get All Transactions
* Get Transaction By ID
* Update Transaction
* Delete Transaction (Soft Delete)
* Recover Deleted Transaction
* Swagger API Documentation

---

## Design Decisions

### 1. ใช้ Express + TypeScript

* TypeScript ช่วยลด runtime error และทำให้โค้ดอ่านง่าย
* Express เหมาะสำหรับ REST API ที่ต้องการความยืดหยุ่น

### 2. แยก Layer ชัดเจน

* **Routes**: จัดการ routing
* **Controllers**: จัดการ business logic
* **Models**: schema และการเชื่อมต่อ database
* **Config**: การตั้งค่าระบบ เช่น database

### 3. ใช้ Soft Delete

* ไม่ลบข้อมูลออกจาก database จริง
* สามารถกู้คืนข้อมูลได้ในอนาคต

### 4. Swagger

* ช่วยให้ผู้ใช้งานและทีมเข้าใจ API ได้ง่าย
* ใช้ทดสอบ API ได้โดยไม่ต้องพึ่ง Postman

---

## What I’d Improve (ถ้ามีเวลาเพิ่ม)

* เพิ่มระบบ Authentication (JWT)
* เพิ่ม Validation (Zod / Joi)
* เพิ่ม Pagination และ Filter
* เพิ่ม Unit Test (Jest)
* เพิ่ม Logging และ Error Handling กลาง
* Deploy บน Cloud (Railway / Render)

---

## Time Spent

อ้างอิงจากเวลาที่พัฒนาจริง

* ออกแบบโครงสร้างโปรเจกต์: ~30 นาที
* เขียน CRUD API + Mongoose Model: ~1.5 ชั่วโมง
* แก้ปัญหา TypeScript / Module / Env: ~1 ชั่วโมง
* เชื่อม MongoDB และทดสอบด้วย Postman: ~30 นาที
* เพิ่ม Swagger และเอกสาร API: ~45 นาที

**รวมเวลาประมาณ: 4 – 4.5 ชั่วโมง**

---

## หมายเหตุ

โปรเจกต์นี้เน้นแสดงแนวคิดด้านโครงสร้าง Back-End, การออกแบบ API และแนวทางการพัฒนา

---

## ผู้พัฒนา

พัฒนาโดย: Back-End Developer (Node.js / Express / MongoDB)
