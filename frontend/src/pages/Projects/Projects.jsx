import { useState, useEffect } from "react";
import { projectsApi } from "../../api";

const RISK_STYLES = {
  Alto: "bg-red-100 text-red-700",
  Medio: "bg-orange-100 text-orange-700",
  Bajo: "bg-green-100 text-green-700",
};

const EMPTY_FORM = { name: "", description: "", manager: "", progress: 0, status: "Planificación", risk: "Bajo" };

function Projects() {
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = () => {
    Promise.all([projectsApi.list(), projectsApi.dashboard()])
      .then(([p, s]) => { setProjects(p); setStats(s); })
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true); setError("");
    try {
      await projectsApi.create({ ...form, progress: parseFloat(form.progress) });
      setShowForm(false); setForm(EMPTY_FORM); load();
    } catch (err) {
      setError(err.detail || "Error al crear proyecto. ¿Sesión iniciada?");
    } finally { setSaving(false); }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`¿Eliminar proyecto "${name}"?`)) return;
    await projectsApi.delete(id);
    load();
  };

  return (
    <div>
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Gestión de Proyectos</h1>
          <p className="text-slate-500 mt-2">Administración, seguimiento y análisis del estado de proyectos registrados.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition"
        >
          {showForm ? "✕ Cancelar" : "+ Nuevo proyecto"}
        </button>
      </header>

      {/* Formulario de creación */}
      {showForm && (
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Crear nuevo proyecto</h2>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-slate-700">Nombre del proyecto *</label>
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                className="mt-1 w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Responsable *</label>
              <input required value={form.manager} onChange={e => setForm({...form, manager: e.target.value})}
                className="mt-1 w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Avance (0-100)</label>
              <input type="number" min="0" max="100" value={form.progress}
                onChange={e => setForm({...form, progress: e.target.value})}
                className="mt-1 w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Estado</label>
              <select value={form.status} onChange={e => setForm({...form, status: e.target.value})}
                className="mt-1 w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Planificación</option><option>En desarrollo</option><option>Completado</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Riesgo</label>
              <select value={form.risk} onChange={e => setForm({...form, risk: e.target.value})}
                className="mt-1 w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none">
                <option>Bajo</option><option>Medio</option><option>Alto</option>
              </select>
            </div>
            {error && <p className="md:col-span-2 text-red-600 text-sm">{error}</p>}
            <div className="md:col-span-2">
              <button type="submit" disabled={saving}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium transition">
                {saving ? "Guardando..." : "Guardar proyecto"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Indicadores */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          ["Proyectos registrados", stats.total_projects ?? "—", "Total de proyectos en la plataforma"],
          ["Proyectos activos", stats.active_projects ?? "—", "Proyectos actualmente en ejecución"],
          ["Riesgos detectados", stats.risks_detected ?? "—", "Proyectos con riesgo alto", true],
        ].map(([label, val, desc, orange]) => (
          <div key={label} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <p className="text-sm text-slate-500">{label}</p>
            <h2 className={`text-3xl font-bold mt-2 ${orange ? "text-orange-500" : "text-slate-800"}`}>{val}</h2>
            <p className="text-xs text-slate-400 mt-2">{desc}</p>
          </div>
        ))}
      </section>

      {/* Tabla */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">Proyectos actuales</h2>
          <p className="text-sm text-slate-500 mt-1">Vista general del avance y nivel de riesgo identificado.</p>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-slate-400">Cargando proyectos...</div>
          ) : projects.length === 0 ? (
            <div className="p-8 text-center text-slate-400">No hay proyectos registrados. ¡Crea el primero!</div>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  {["Proyecto","Responsable","Avance","Estado","Riesgo",""].map(h => (
                    <th key={h} className="px-6 py-4 text-sm font-medium text-slate-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id} className="border-t border-slate-100 hover:bg-slate-50 transition">
                    <td className="px-6 py-5 font-medium text-slate-800">{p.name}</td>
                    <td className="px-6 py-5 text-slate-600">{p.manager}</td>
                    <td className="px-6 py-5 text-slate-700 font-medium">{p.progress}%</td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-700">{p.status}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-sm ${RISK_STYLES[p.risk] || "bg-slate-100 text-slate-700"}`}>{p.risk}</span>
                    </td>
                    <td className="px-6 py-5">
                      <button onClick={() => handleDelete(p.id, p.name)}
                        className="text-xs text-red-500 hover:text-red-700 transition">Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}

export default Projects;
