export default function Services() {
  const services = [
    "File-Based Routing",
    "Server Components",
    "Tailwind CSS",
    "Image Optimization",
  ];

  return (
    <main className="min-h-screen bg-orange-100 p-10">

      <h1 className="text-5xl font-bold text-center mb-10">
        Features
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {services.map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 transition"
          >
            <h2 className="text-2xl font-bold">{item}</h2>
          </div>
        ))}
      </div>

    </main>
  );
}