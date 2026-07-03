import { useState, useEffect } from "react";
import { projectsApi } from "../../api";

const RISK_STYLES = {
  Alto: "bg-red-100 text-red-700",
  Medio: "bg-orange-100 text-orange-700",
  Bajo: "bg-green-100 text-green-700",
};

function Predictive() {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    projectsApi.predictive()
      .then(setPredictions)
      .catch(() => setPredictions([]))
      .finally(() => setLoading(false));
  }, []);

  const total = predictions.length;
  const alerts = predictions.filter(p => p.risk === "Alto").length;
  const avgRisk = total === 0 ? "—"
    : alerts / total > 0.5 ? "Alto"
    : predictions.filter(p => p.risk === "Medio").length / total > 0.3 ? "Medio"
    : "Bajo";

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Análisis Predictivo</h1>
        <p className="text-slate-500 mt-2">
          Evaluación inteligente del estado de proyectos y detección temprana de riesgos.
        </p>
      </header>

      {/* Resumen */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          ["Proyectos analizados", total, false],
          ["Riesgo promedio", avgRisk, avgRisk === "Alto"],
          ["Alertas generadas", alerts, alerts > 0],
        ].map(([label, val, orange]) => (
          <div key={label} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <p className="text-sm text-slate-500">{label}</p>
            <h2 className={`text-3xl font-bold mt-3 ${orange ? "text-orange-500" : "text-slate-800"}`}>{val}</h2>
          </div>
        ))}
      </section>

      {/* Paneles */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">Factores analizados</h2>
          <ul className="mt-5 space-y-3 text-slate-600">
            {[
              "Avance actual del proyecto",
              "Cumplimiento de tareas asignadas",
              "Tiempo estimado vs tiempo utilizado",
              "Historial de retrasos",
            ].map(f => (
              <li key={f} className="flex items-center gap-3">
                <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 text-white shadow-sm">
          <h2 className="text-xl font-semibold">Recomendación del sistema</h2>
          <p className="mt-5 text-slate-300 leading-relaxed">
            {alerts > 0
              ? `Se detectaron ${alerts} proyecto(s) con riesgo alto. Se recomienda revisar la distribución de tareas y recursos de inmediato.`
              : total === 0
              ? "No hay proyectos registrados para analizar. Crea proyectos desde el módulo de Gestión."
              : "El estado general de los proyectos es estable. Continúa monitoreando el avance periódicamente."}
          </p>
          <div className={`mt-6 inline-block px-4 py-2 rounded-full text-sm font-medium ${
            alerts > 0 ? "bg-orange-500/20 text-orange-300" : "bg-green-500/20 text-green-300"
          }`}>
            {alerts > 0 ? "Atención requerida" : "Estado estable"}
          </div>
        </div>
      </section>

      {/* Tabla predictiva */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">Resultados de predicción</h2>
          <p className="text-sm text-slate-500 mt-1">Probabilidad de retraso calculada por proyecto.</p>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-400">Calculando predicciones...</div>
        ) : predictions.length === 0 ? (
          <div className="p-8 text-center text-slate-400">Sin proyectos para analizar.</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                {["Proyecto", "Progreso", "Prob. de retraso", "Riesgo", "Recomendación"].map(h => (
                  <th key={h} className="px-6 py-4 text-sm text-slate-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {predictions.map((item, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50 transition">
                  <td className="px-6 py-5 font-medium text-slate-800">{item.project}</td>
                  <td className="px-6 py-5 text-slate-600">{item.progress}%</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-200 rounded-full max-w-24">
                        <div
                          className={`h-2 rounded-full ${item.delay_probability > 60 ? "bg-red-500" : item.delay_probability > 30 ? "bg-orange-400" : "bg-green-500"}`}
                          style={{ width: `${item.delay_probability}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{item.delay_probability}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${RISK_STYLES[item.risk] || "bg-slate-100 text-slate-700"}`}>
                      {item.risk}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-slate-600 text-sm">{item.recommendation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Predictive;
