export default function About() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">

      <div className="bg-white p-10 rounded-2xl shadow-xl max-w-3xl">

        <h1 className="text-5xl font-bold text-slate-800 mb-6">
          About Next.js
        </h1>

        <p className="text-lg leading-8 text-slate-600">
          Next.js is a React framework that provides file-based routing,
          server-side rendering, static site generation, image optimization,
          API routes, and excellent developer experience.
        </p>

      </div>

    </main>
  );
}