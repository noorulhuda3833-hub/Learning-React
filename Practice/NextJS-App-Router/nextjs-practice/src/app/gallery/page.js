export default function Gallery() {
  return (
    <main className="min-h-screen bg-purple-100 p-10">

      <h1 className="text-5xl font-bold text-center mb-8">
        Gallery
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

        {[1,2,3,4,5,6].map((item) => (
          <div
            key={item}
            className="h-40 rounded-xl bg-purple-400 flex items-center justify-center text-white text-3xl font-bold shadow-lg"
          >
            {item}
          </div>
        ))}

      </div>

    </main>
  );
}