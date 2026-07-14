const activities = [
  "Ahmed created a new report",
  "Sara updated user settings",
  "Hamza completed an order",
  "Revenue increased by 12%",
];

export default function RecentActivity() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-5">

        {activities.map((activity, index) => (

          <div
            key={index}
            className="flex gap-4 items-start"
          >

            <div className="w-3 h-3 rounded-full bg-indigo-500 mt-2"></div>

            <div>

              <p>{activity}</p>

              <p className="text-sm text-slate-500">
                2 hours ago
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}