export default function SettingsPage() {
  return (
    <div className="max-w-3xl">

      <h1 className="text-4xl font-bold mb-8">
        Settings
      </h1>

      <div className="bg-slate-900 rounded-3xl border border-slate-700 p-8">

        <div className="space-y-6">

          <div>

            <label className="block mb-2 text-slate-400">
              Full Name
            </label>

            <input
              className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              defaultValue="Noor Ul Huda"
            />

          </div>

          <div>

            <label className="block mb-2 text-slate-400">
              Email
            </label>

            <input
              className="w-full bg-slate-800 rounded-xl p-4 outline-none"
              defaultValue="noor@example.com"
            />

          </div>

          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl transition">
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}