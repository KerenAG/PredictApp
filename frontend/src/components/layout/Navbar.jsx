import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();

  const initials = user.name
    ? user.name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
    : "PA";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
      <h1 className="text-lg font-semibold text-slate-700">Sistema de Gestión de Proyectos</h1>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium text-slate-700">{user.name || "Usuario"}</p>
          <p className="text-xs text-slate-400">{user.role || "—"}</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
          {initials}
        </div>
        <button
          onClick={handleLogout}
          className="ml-2 text-xs text-slate-400 hover:text-red-500 transition"
          title="Cerrar sesión"
        >
          Salir
        </button>
      </div>
    </header>
  );
}

export default Navbar;
