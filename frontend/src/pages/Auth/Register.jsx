import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi } from "../../api";

function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Desarrollador" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await authApi.register(form);
      // Auto-login después del registro
      const data = await authApi.login({ email: form.email, password: form.password });
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.detail || "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <section className="hidden lg:flex flex-1 flex-col justify-between p-12 text-white">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-xl">PA</div>
            <span className="text-xl font-semibold">PredictApp</span>
          </div>
          <div className="mt-20 max-w-lg">
            <h1 className="text-5xl font-bold leading-tight">
              Construye equipos,
              <span className="text-blue-400"> organiza proyectos</span>
            </h1>
            <p className="mt-6 text-slate-400 text-lg leading-relaxed">
              Crea tu cuenta para gestionar proyectos, controlar tareas
              y utilizar herramientas de análisis predictivo.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 max-w-lg">
          {[["Proyectos activos","8"],["Avance promedio","72%"],["Riesgos detectados","2"]].map(([label,val]) => (
            <div key={label} className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-sm text-slate-400">{label}</p>
              <h3 className="text-2xl font-bold mt-1">{val}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="flex-1 flex items-center justify-center p-6 bg-slate-100">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800">Crear cuenta</h2>
              <p className="text-slate-500 mt-2">Registra un nuevo usuario en la plataforma.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700">Nombre completo</label>
                <input
                  type="text" required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Nombre del usuario"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Correo electrónico</label>
                <input
                  type="email" required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="correo@empresa.com"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Rol dentro del sistema</label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option>Administrador</option>
                  <option>Project Manager</option>
                  <option>Desarrollador</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700">Contraseña</label>
                <input
                  type="password" required minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {error && (
                <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit" disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition mt-3"
              >
                {loading ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="text-blue-600 hover:underline font-medium">Inicia sesión</Link>
            </p>
            <p className="text-center text-xs text-slate-400 mt-4">
              Sistema de Gestión de Proyectos con Análisis Predictivo
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
