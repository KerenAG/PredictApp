import { useState, useEffect } from "react";
import { projectsApi } from "../../api";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi.dashboard()
      .then(setStats)
      .catch(() => setStats({ total_projects: 0, active_projects: 0, risks_detected: 0, average_progress: 0 }))
      .finally(() => setLoading(false));
  }, []);

  const metrics = stats ? [
    { title: "Proyectos activos", value: stats.active_projects, description: "Proyectos actualmente en seguimiento" },
    { title: "Avance promedio", value: `${stats.average_progress}%`, description: "Promedio de progreso de todos los proyectos" },
    { title: "Riesgos detectados", value: stats.risks_detected, description: "Proyectos con riesgo alto", highlight: true },
    { title: "Total proyectos", value: stats.total_projects, description: "Proyectos registrados en la plataforma" },
  ] : [];

  return (
    <div>
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800">
          Sistema de Gestión de Proyectos
          <span className="block text-blue-600">con Análisis Predictivo</span>
        </h1>
        <p className="mt-3 text-slate-500">
          Panel de control inicial para seguimiento, métricas y detección temprana de riesgos.
        </p>
      </header>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 animate-pulse h-28" />
          ))}
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <p className="text-sm text-slate-500">{metric.title}</p>
              <h2 className={`text-3xl font-bold mt-3 ${metric.highlight ? "text-orange-500" : "text-slate-800"}`}>
                {metric.value}
              </h2>
              <p className="text-xs text-slate-400 mt-3">{metric.description}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mt-8 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">Estado general del desarrollo</h2>
            <p className="text-sm text-slate-500 mt-1">Progreso del sistema durante la fase de construcción.</p>
          </div>
          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
            Fase 1 - Desarrollo inicial
          </span>
        </div>
        <div className="mt-6 space-y-5">
          {[["Arquitectura frontend", 80, "bg-blue-600"], ["Backend y API REST", 75, "bg-green-600"], ["Módulos iniciales", 40, "bg-purple-600"]].map(([label, pct, color]) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-2">
                <span>{label}</span><span>{pct}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full">
                <div className={`h-3 ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
