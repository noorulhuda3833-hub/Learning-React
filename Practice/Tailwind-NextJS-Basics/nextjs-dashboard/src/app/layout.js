import "./globals.css";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Premium Dashboard",
  description: "Next.js + Tailwind Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">

        <div className="flex min-h-screen">

          <Sidebar />

          <div className="flex-1 flex flex-col">

            <Navbar />

            <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
              {children}
            </main>

            <Footer />

          </div>

        </div>

      </body>
    </html>
  );
}