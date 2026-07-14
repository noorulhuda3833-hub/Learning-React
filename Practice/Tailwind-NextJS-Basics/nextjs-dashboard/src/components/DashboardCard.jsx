export default function DashboardCard({
  title,
  value,
  growth,
  color,
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-indigo-500">

      <p className="text-slate-400">
        {title}
      </p>

      <h2 className="mt-3 text-4xl font-bold">
        {value}
      </h2>

      <p className={`mt-4 font-medium ${color}`}>
        {growth}
      </p>

    </div>
  );
}