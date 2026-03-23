function AccountCard({ bank = "Bank", amount = 0, active = false }) {
  return (
    <div
      className={`p-4 rounded-xl bg-zinc-900 border ${
        active ? "border-emerald-400" : "border-zinc-800"
      }`}
    >
      <p className="text-gray-400 text-sm">{bank}</p>

      <p className="text-lg font-bold mt-1 text-white">
        ${Number(amount).toLocaleString()}
      </p>

      <p className="text-green-500 text-xs">+125 since last hour </p>
    </div>
  );
}

export default AccountCard;
