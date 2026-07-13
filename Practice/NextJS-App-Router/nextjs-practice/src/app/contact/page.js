export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-100 flex justify-center items-center">

      <form className="bg-white shadow-xl rounded-xl p-8 w-[400px]">

        <h1 className="text-3xl font-bold mb-6">
          Contact Us
        </h1>

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Name"
        />

        <input
          className="border p-3 rounded w-full mb-4"
          placeholder="Email"
        />

        <textarea
          className="border p-3 rounded w-full mb-4"
          rows="4"
          placeholder="Message"
        />

        <button className="bg-blue-600 text-white px-5 py-3 rounded hover:bg-blue-800 w-full">
          Send Message
        </button>

      </form>

    </main>
  );
}