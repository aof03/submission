import { Router } from "express";
import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  recoverTransaction
} from "../controllers/transaction.controller";

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Transaction:
 *       type: object
 *       required:
 *         - type
 *         - amount
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         type:
 *           type: string
 *           enum: [income, expense]
 *           description: ประเภทการเงิน
 *         amount:
 *           type: number
 *           description: จำนวนเงิน
 *         description:
 *           type: string
 *           description: รายละเอียด
 *         deleted:
 *           type: boolean
 *           description: Soft delete
 *       example:
 *         type: income
 *         amount: 1000
 *         description: เงินเดือน
 *         deleted: false
 */

/**
 * @swagger
 * /api/transactions:
 *   get:
 *     summary: ดึงรายการ Transaction ทั้งหมด
 *     responses:
 *       200:
 *         description: รายการ Transaction
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 */
router.get("/", getTransactions);

/**
 * @swagger
 * /api/transactions/{id}:
 *   get:
 *     summary: ดึง Transaction โดย ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Transaction ID
 *     responses:
 *       200:
 *         description: Transaction ที่เจอ
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 */
router.get("/:id", getTransactionById);

/**
 * @swagger
 * /api/transactions:
 *   post:
 *     summary: สร้าง Transaction ใหม่
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Transaction'
 *     responses:
 *       201:
 *         description: สร้าง Transaction สำเร็จ
 */
router.post("/", createTransaction);

/**
 * @swagger
 * /api/transactions/{id}:
 *   put:
 *     summary: อัปเดต Transaction
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Transaction'
 *     responses:
 *       200:
 *         description: Transaction ที่อัปเดตแล้ว
 */
router.put("/:id", updateTransaction);

/**
 * @swagger
 * /api/transactions/{id}:
 *   delete:
 *     summary: Soft Delete Transaction
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Soft delete สำเร็จ
 */
router.delete("/:id", deleteTransaction);

/**
 * @swagger
 * /api/transactions/recover/{id}:
 *   post:
 *     summary: กู้คืน Transaction ที่ถูกลบ
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Recovery สำเร็จ
 */
router.post("/recover/:id", recoverTransaction);

export default router;
