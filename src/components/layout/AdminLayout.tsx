import { NavLink, Outlet } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Estudiantes", path: "/admin/students" },
  { name: "Carreras", path: "/admin/careers" },
  { name: "Ciclos", path: "/admin/cycles" },
  { name: "Cursos", path: "/admin/courses" },
  { name: "Docentes", path: "/admin/teachers" },
  { name: "Aulas", path: "/admin/classrooms" },
  { name: "Turnos", path: "/admin/shifts" },
  { name: "Horarios", path: "/admin/schedules" },
  { name: "Avisos", path: "/admin/notices" },
];

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-cyan-400">
            ISTPH Admin
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Panel administrativo institucional
          </p>
        </div>

        <nav className="space-y-2 flex-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex items-center px-4 py-3 rounded-xl transition
                ${
                  isActive
                    ? "bg-cyan-500 text-slate-950 font-semibold"
                    : "hover:bg-slate-800 text-slate-300"
                }
              `
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button className="w-full bg-slate-800 hover:bg-slate-700 transition rounded-xl py-3">
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;