import { Request, Response } from 'express';
import { Transaction } from '../models/transaction.model';

// Create Transaction
export const createTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const transaction = new Transaction(req.body);
        const saved = await transaction.save();
        res.status(201).json(saved);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
        return;
    }
};

// Get All Transactions
export const getTransactions = async (_req: Request, res: Response): Promise<void> => {
    try {
        const transactions = await Transaction.find({ deleted: false });
        res.json(transactions);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
        return;
    }
};

// Get Transaction by ID
export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
    try {
        const transaction = await Transaction.findById(req.params.id);
        if (!transaction) {
            res.status(404).json({ error: 'Not found' });
            return;
        }
        res.json(transaction);
    } catch (err: any) {
        res.status(500).json({ error: err.message });
        return;
    }
};

// Update Transaction
export const updateTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const updated = await Transaction.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated) {
            res.status(404).json({ error: 'Not found' });
            return;
        }
        res.json(updated);
    } catch (err: any) {
        res.status(400).json({ error: err.message });
        return;
    }
};

// Soft Delete Transaction
export const deleteTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const deleted = await Transaction.findByIdAndUpdate(
            req.params.id,
            { deleted: true },
            { new: true }
        );
        if (!deleted) {
            res.status(404).json({ error: 'Not found' });
            return;
        }
        res.json({ message: 'Transaction soft deleted', transaction: deleted });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
        return;
    }
};

// Recover Transaction
export const recoverTransaction = async (req: Request, res: Response): Promise<void> => {
    try {
        const recovered = await Transaction.findByIdAndUpdate(
            req.params.id,
            { deleted: false },
            { new: true }
        );
        if (!recovered) {
            res.status(404).json({ error: 'Not found' });
            return;
        }
        res.json({ message: 'Transaction recovered', transaction: recovered });
    } catch (err: any) {
        res.status(500).json({ error: err.message });
        return;
    }
};
