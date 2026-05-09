import { API_URL } from "../../../config/api";

function DashboardPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-3">
        Dashboard Principal
      </h1>

      <p className="text-slate-400 mb-8">
        API: {API_URL}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400">Estudiantes</p>
          <h2 className="text-4xl font-bold mt-2 text-cyan-400">1200</h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400">Carreras</p>
          <h2 className="text-4xl font-bold mt-2 text-cyan-400">12</h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400">Cursos</p>
          <h2 className="text-4xl font-bold mt-2 text-cyan-400">86</h2>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-slate-400">Avisos</p>
          <h2 className="text-4xl font-bold mt-2 text-cyan-400">5</h2>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;