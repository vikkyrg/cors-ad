import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard" },
  { to: "/products", label: "All Products" },
  { to: "/products/add", label: "Add Product" },
];

export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 bg-slate-900 text-slate-100 md:min-h-screen flex-shrink-0">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold tracking-tight text-white">StoreAdmin</h1>
        <p className="text-xs text-slate-400 mt-1">MERN CORS Learning Panel</p>
      </div>
      <nav className="p-4 flex md:flex-col gap-2 overflow-x-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
