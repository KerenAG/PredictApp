import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "" },
  { to: "/projects",  label: "Proyectos",  icon: "" },
  { to: "/predictive",label: "Análisis Predictivo", icon: "" },
];

function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-bold">PA</div>
        <h2 className="text-xl font-semibold">PredictApp</h2>
      </div>
      <nav className="space-y-1 flex-1">
        {links.map(({ to, label, icon }) => (
          <Link
            key={to}
            to={to}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm font-medium ${
              pathname === to
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span>{icon}</span>
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-6 border-t border-slate-700">
        <p className="text-xs text-slate-500 text-center">PredictApp v1.0.0</p>
      </div>
    </aside>
  );
}

export default Sidebar;
