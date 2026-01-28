import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex gap-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "font-semibold text-blue-600"
              : "text-gray-600 hover:text-blue-500"
          }
        >
          Scan
        </NavLink>

        <NavLink
          to="/manage"
          className={({ isActive }) =>
            isActive
              ? "font-semibold text-blue-600"
              : "text-gray-600 hover:text-blue-500"
          }
        >
          Quản lý
        </NavLink>
      </div>
    </nav>
  );
}
