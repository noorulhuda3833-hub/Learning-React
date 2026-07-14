import DashboardCard from "./DashboardCard";

export default function StatsGrid() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <DashboardCard
        title="Revenue"
        value="$18,240"
        growth="+12% this month"
        color="text-emerald-400"
      />

      <DashboardCard
        title="Users"
        value="1,248"
        growth="+18% this month"
        color="text-emerald-400"
      />

      <DashboardCard
        title="Orders"
        value="620"
        growth="+8% this month"
        color="text-amber-400"
      />

      <DashboardCard
        title="Rating"
        value="4.9"
        growth="Excellent"
        color="text-cyan-400"
      />

    </section>
  );
}