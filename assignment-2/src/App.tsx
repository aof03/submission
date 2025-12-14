import { useState } from "react";
import TransactionItem from "./components/TransactionItem";
import SummaryCard from "./components/SummaryCard";
import { transactions } from "./data/transactions";

function App() {
  const [showTransactions, setShowTransactions] = useState(false);

  // ============================
  // คำนวณยอดรวม
  // ============================
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  // ============================
  // ฟังก์ชันแปลงตัวเลขเป็นเงิน
  // ============================
  const formatCurrency = (amount: number) =>
    amount.toLocaleString("th-TH", {
      style: "currency",
      currency: "THB",
    });

  // ============================
  // JSX
  // ============================
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
        
        {/* Header */}
        <h1 className="text-2xl font-bold text-slate-800 text-center">
          Transaction Dashboard
        </h1>

        {/* Summary Cards - แนวนอน */}
        <div className="flex flex-col sm:flex-row gap-4">
          <SummaryCard
            label="Income"
            amount={formatCurrency(income)}
            color="text-green-600"
            icon="up"
            className="flex-1"
          />
          <SummaryCard
            label="Expense"
            amount={formatCurrency(expense)}
            color="text-red-500"
            icon="down"
            className="flex-1"
          />
          <SummaryCard
            label="Balance"
            amount={formatCurrency(balance)}
            color="text-slate-800"
            icon="balance"
            className="flex-1"
          />
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setShowTransactions(!showTransactions)}
          className="
            w-full
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            py-3
            text-white
            font-semibold
            hover:bg-blue-700
            active:scale-95
            transition
          "
        >
          {showTransactions ? "ซ่อนรายการ" : "แสดงรายการ"}
          <span
            className={`transition-transform ${showTransactions ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </button>

        {/* Transaction List */}
        {showTransactions && (
          <div className="bg-white rounded-xl shadow animate-fade-in">
            <ul className="divide-y">
              {transactions.map((tx) => (
                <TransactionItem key={tx.id} tx={tx} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
