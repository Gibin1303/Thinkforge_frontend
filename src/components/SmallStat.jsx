function SmallStat({ title, amount }) {
  return (
    <div className="bg-zinc-800 p-4 rounded-xl">
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-lg font-semibold mt-1">{amount}</p>
      <p className="text-gray-500 text-xs">+20.1% from last month</p>
    </div>
  );
}

export default SmallStat