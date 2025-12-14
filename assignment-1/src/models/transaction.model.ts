import { Schema, model, Document } from 'mongoose';

export interface ITransaction extends Document {
    type: 'income' | 'expense';
    amount: number;
    description?: string;
    date: Date;
    deleted?: boolean;
}

const transactionSchema = new Schema<ITransaction>({
    type: { type: String, enum: ['income', 'expense'], required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    date: { type: Date, default: Date.now },
    deleted: { type: Boolean, default: false }
}, { timestamps: true });

export const Transaction = model<ITransaction>('Transaction', transactionSchema);
