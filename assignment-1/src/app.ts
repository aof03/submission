import express from "express";
import dotenv from "dotenv";
import transactionRoutes from "./routes/transaction.routes";
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

// โหลด environment variables
dotenv.config();

const app = express();

// Middleware สำหรับ JSON
app.use(express.json());

// Transaction routes
app.use("/api/transactions", transactionRoutes);

// --- Swagger setup ---

// ถ้าใช้ TypeScript และ swagger-jsdoc ไม่มี types ให้สร้างไฟล์:
// src/types/swagger-jsdoc.d.ts
// declare module "swagger-jsdoc";

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Transaction API",
      version: "1.0.0",
      description: "API สำหรับจัดการ Transaction CRUD",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./src/routes/*.ts", "./src/controllers/*.ts"], // ไฟล์ที่มี annotations
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Route สำหรับ Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
 