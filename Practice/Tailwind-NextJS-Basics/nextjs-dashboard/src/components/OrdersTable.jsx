const orders = [
  {
    id: "#1001",
    customer: "Noor Ul Huda",
    amount: "$320",
    status: "Completed",
  },
  {
    id: "#1002",
    customer: "Ahmed Ali",
    amount: "$210",
    status: "Pending",
  },
  {
    id: "#1003",
    customer: "Sara Khan",
    amount: "$520",
    status: "Completed",
  },
  {
    id: "#1004",
    customer: "Hamza",
    amount: "$160",
    status: "Cancelled",
  },
];

export default function OrdersTable() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">

      <div className="p-6 border-b border-slate-800">

        <h2 className="text-2xl font-bold">
          Recent Orders
        </h2>

      </div>

      <table className="w-full">

        <thead className="bg-slate-800">

          <tr>

            <th className="text-left p-4">Order</th>
            <th className="text-left p-4">Customer</th>
            <th className="text-left p-4">Amount</th>
            <th className="text-left p-4">Status</th>

          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr
              key={order.id}
              className="border-t border-slate-800 hover:bg-slate-800 transition"
            >

              <td className="p-4">{order.id}</td>

              <td>{order.customer}</td>

              <td>{order.amount}</td>

              <td>

                <span
                  className={`px-3 py-1 rounded-full text-sm
                    ${
                      order.status === "Completed"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : order.status === "Pending"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                >
                  {order.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}