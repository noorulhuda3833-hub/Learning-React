const team = [
  "Noor Ul Huda",
  "Ahmed Ali",
  "Sara Khan",
  "Hamza",
];

export default function TeamCard() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Team Members
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {team.map((member) => (

          <div
            key={member}
            className="bg-slate-800 rounded-xl p-5 text-center hover:bg-slate-700 transition"
          >

            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 mx-auto flex items-center justify-center text-xl font-bold mb-4">
              {member.charAt(0)}
            </div>

            <h3 className="font-semibold">
              {member}
            </h3>

            <p className="text-slate-400 text-sm mt-1">
              Team Member
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}