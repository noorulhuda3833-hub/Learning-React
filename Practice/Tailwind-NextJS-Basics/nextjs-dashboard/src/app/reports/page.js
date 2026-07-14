const reports = [
  {
    title: "Revenue",
    value: "$45,200",
  },
  {
    title: "Orders",
    value: "1,245",
  },
  {
    title: "Customers",
    value: "824",
  },
  {
    title: "Growth",
    value: "24%",
  },
];

export default function ReportsPage() {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-8">
        Reports
      </h1>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

        {reports.map((report) => (

          <div
            key={report.title}
            className="bg-slate-900 rounded-3xl p-8 border border-slate-700 hover:scale-105 transition"
          >

            <p className="text-slate-400">
              {report.title}
            </p>

            <h2 className="text-4xl font-bold mt-4">
              {report.value}
            </h2>

          </div>

        ))}

      </div>

    </div>
  );
}