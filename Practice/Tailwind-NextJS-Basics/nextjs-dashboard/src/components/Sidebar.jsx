import Link from "next/link";

const links = [
  { name: "Dashboard", href: "/" },
  { name: "Users", href: "/users" },
  { name: "Reports", href: "/reports" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="p-8 border-b border-slate-800">

        <h1 className="text-3xl font-bold text-indigo-400">
          NextDash
        </h1>

        <p className="text-slate-400 mt-2">
          Admin Dashboard
        </p>

      </div>

      <nav className="flex-1 p-5">

        <ul className="space-y-3">

          {links.map((link) => (

            <li key={link.name}>

              <Link
                href={link.href}
                className="block rounded-xl px-5 py-3 hover:bg-slate-800 hover:text-indigo-400 transition"
              >
                {link.name}
              </Link>

            </li>

          ))}

        </ul>

      </nav>

    </aside>
  );
}