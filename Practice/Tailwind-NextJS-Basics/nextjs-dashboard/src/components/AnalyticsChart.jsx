export default function AnalyticsChart() {
  const bars = [40, 65, 55, 90, 70, 85, 60];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

      <div className="flex justify-between items-center mb-8">

        <div>
          <h2 className="text-2xl font-bold">Revenue Analytics</h2>
          <p className="text-slate-400 text-sm">
            Weekly performance overview
          </p>
        </div>

        <span className="text-emerald-400 font-semibold">
          +18%
        </span>

      </div>

      <div className="flex items-end justify-between h-64">

        {bars.map((height, index) => (
          <div
            key={index}
            className="w-10 bg-gradient-to-t from-indigo-600 to-cyan-400 rounded-t-xl hover:opacity-80 transition"
            style={{ height: `${height}%` }}
          />
        ))}

      </div>

    </div>
  );
}