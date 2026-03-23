function Transaction({ title, amount, status }) {
  return (
    <div className="flex justify-between items-center py-8 border border-zinc-800">
      <div className="px-10">
        <p className="text-sm">{title}</p>
        <p className="text-gray-500 text-xs">May 22, 2025</p>
      </div>

      <div className="text-right px-10">
        <p className="font-semibold">{amount}</p>
        <p className="text-emerald-400 text-xs">{status}</p>
      </div>
    </div>
  );
}

export default Transaction