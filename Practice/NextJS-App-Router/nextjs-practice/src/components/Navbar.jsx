import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-5">

        <h1 className="text-2xl font-bold text-blue-600">
          NextJS Practice
        </h1>

        <div className="flex gap-8 text-slate-700 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/services" className="hover:text-blue-600">Services</Link>
          <Link href="/gallery" className="hover:text-blue-600">Gallery</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </div>

      </div>
    </nav>
  );
}