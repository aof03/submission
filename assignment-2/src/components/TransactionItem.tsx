import type { Transaction } from "../types/transaction";

type Props = {
  tx: Transaction;
};

export default function TransactionItem({ tx }: Props) {
  return (
    <li className="p-4 flex justify-between items-center">
      <div>
        <p className="font-medium text-slate-800">
          {tx.description}
        </p>
        <p className="text-sm text-slate-500">
          {new Date(tx.date).toLocaleDateString("th-TH")}
        </p>
      </div>

      <p
        className={`font-semibold ${
          tx.type === "income"
            ? "text-green-600"
            : "text-red-500"
        }`}
      >
        {tx.type === "income" ? "+" : "-"}
        {tx.amount.toLocaleString("th-TH", {
          style: "currency",
          currency: "THB",
        })}
      </p>
    </li>
  );
}
