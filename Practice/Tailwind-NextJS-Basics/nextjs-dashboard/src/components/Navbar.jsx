export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="flex items-center justify-between px-8 py-5">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-slate-400 mt-1">
            Welcome back, Noor 👋
          </p>
        </div>

        <div className="flex items-center gap-5">
          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 outline-none focus:border-indigo-500"
          />

          <button className="rounded-xl bg-indigo-600 px-5 py-3 hover:bg-indigo-500">
            Upgrade
          </button>

          <div className="w-11 h-11 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 flex items-center justify-center font-bold">
            N
          </div>
        </div>
      </div>
    </header>
  );
}