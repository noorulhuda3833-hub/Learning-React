import Hero from "../components/Hero";
import StatsGrid from "../components/StatsGrid";
import AnalyticsChart from "../components/AnalyticsChart";
import OrdersTable from "../components/OrdersTable";
import RecentActivity from "../components/RecentActivity";
import TeamCard from "../components/TeamCard";

export default function Home() {
  return (
    <div className="space-y-8">

      <Hero />

      <StatsGrid />

      <div className="grid gap-8 lg:grid-cols-3">

        <div className="lg:col-span-2">
          <AnalyticsChart />
        </div>

        <RecentActivity />

      </div>

      <OrdersTable />

      <TeamCard />

    </div>
  );
}