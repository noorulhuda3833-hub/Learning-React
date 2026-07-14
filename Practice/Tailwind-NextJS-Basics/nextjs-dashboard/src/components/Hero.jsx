export default function Hero() {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 shadow-2xl">

      <p className="text-indigo-100 text-sm uppercase tracking-widest">
        Dashboard Overview
      </p>

      <h1 className="mt-3 text-5xl font-bold">
        Welcome Back,
        <br />
        Noor Ul Huda 👋
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-indigo-100">
        Monitor your application's performance, manage users,
        generate reports and explore analytics from one beautiful
        dashboard built with Next.js and Tailwind CSS.
      </p>

      <div className="mt-8 flex gap-4">

        <button className="rounded-xl bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-200 transition">
          View Reports
        </button>

        <button className="rounded-xl border border-white px-6 py-3 text-white hover:bg-white hover:text-slate-900 transition">
          Learn More
        </button>

      </div>

    </section>
  );
}