import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authApi } from "../../api";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await authApi.login(form);
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.detail || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Panel informativo */}
      <section className="hidden lg:flex flex-1 flex-col justify-between p-12 text-white">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center font-bold text-xl">PA</div>
            <span className="text-xl font-semibold">PredictApp</span>
          </div>
          <div className="mt-20 max-w-lg">
            <h1 className="text-5xl font-bold leading-tight">
              Gestión inteligente de proyectos
              <span className="text-blue-400"> con análisis predictivo</span>
            </h1>
            <p className="mt-6 text-slate-400 text-lg leading-relaxed">
              Plataforma diseñada para organizar proyectos, monitorear avances
              y anticipar posibles riesgos mediante análisis basado en datos.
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

      {/* Formulario */}
      <section className="flex-1 flex items-center justify-center p-6 bg-slate-100">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-800">Iniciar sesión</h2>
              <p className="text-slate-500 mt-2">Accede al panel de administración de proyectos.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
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
                <label className="text-sm font-medium text-slate-700">Contraseña</label>
                <input
                  type="password" required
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
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition"
              >
                {loading ? "Verificando..." : "Entrar al sistema"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              ¿No tienes cuenta?{" "}
              <Link to="/register" className="text-blue-600 hover:underline font-medium">Regístrate</Link>
            </p>
            <div className="mt-6 text-center text-xs text-slate-400">
              PredictApp · Gestión inteligente de proyectos
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
