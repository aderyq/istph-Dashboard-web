function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 shadow-2xl">
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">
          Dashboard Web
        </h1>

        <p className="text-slate-300">
          Base profesional del administrador del instituto
        </p>

        <button className="mt-6 bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-xl font-semibold text-slate-950">
          Ingresar
        </button>
      </div>
    </div>
  )
}

export default App