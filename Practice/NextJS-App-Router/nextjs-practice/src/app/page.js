export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100">

      <h1 className="text-6xl font-extrabold text-slate-800">
        Welcome to Next.js
      </h1>

      <p className="mt-6 text-xl text-slate-600 max-w-xl text-center">
        Exploring App Router, Tailwind CSS, reusable components, and modern UI.
      </p>

      <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg transition">
        Get Started
      </button>

    </main>
  );
}