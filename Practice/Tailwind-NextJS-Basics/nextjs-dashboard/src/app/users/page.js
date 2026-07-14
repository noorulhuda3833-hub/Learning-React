const users = [
  {
    id: 1,
    name: "Noor Ul Huda",
    role: "Frontend Developer",
    status: "Active",
  },
  {
    id: 2,
    name: "Ahmed Ali",
    role: "Backend Developer",
    status: "Active",
  },
  {
    id: 3,
    name: "Sara Khan",
    role: "UI Designer",
    status: "Pending",
  },
  {
    id: 4,
    name: "Hamza",
    role: "QA Engineer",
    status: "Inactive",
  },
];

export default function UsersPage() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">Users</h1>
        <p className="text-slate-400 mt-2">
          Manage your team members.
        </p>
      </div>

      <div className="bg-slate-900 rounded-3xl border border-slate-700 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800">

            <tr>

              <th className="text-left p-5">Name</th>
              <th className="text-left p-5">Role</th>
              <th className="text-left p-5">Status</th>

            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr
                key={user.id}
                className="border-t border-slate-700 hover:bg-slate-800 transition"
              >

                <td className="p-5">{user.name}</td>

                <td>{user.role}</td>

                <td>

                  <span
                    className={`px-3 py-1 rounded-full text-sm
                    ${
                      user.status === "Active"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : user.status === "Pending"
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {user.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}