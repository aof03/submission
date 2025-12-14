type SummaryCardProps = {
  label: string;
  amount: string;
  color: string;
  className?: string;
  icon?: "up" | "down" | "balance";
};

export default function SummaryCard({
  label,
  amount,
  color,
  className = "",
  icon,
}: SummaryCardProps) {
  // เลือก icon
  const renderIcon = () => {
    if (icon === "up") return "📈";
    if (icon === "down") return "📉";
    if (icon === "balance") return "💰";
    return null;
  };

  return (
    <div
      className={`flex-1 bg-white rounded-xl shadow p-6 flex flex-col justify-between items-start ${className}`}
    >
      <div className="flex items-center gap-2">
        {renderIcon()}
        <p className="text-sm text-slate-500">{label}</p>
      </div>
      <p className={`text-2xl font-semibold mt-2 ${color}`}>{amount}</p>
    </div>
  );
}
