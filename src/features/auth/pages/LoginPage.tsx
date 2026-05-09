function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 w-full max-w-md shadow-2xl">
        <h1 className="text-3xl font-bold text-cyan-400 mb-2">
          Admin Login
        </h1>

        <p className="text-slate-400 mb-8">
          Acceso al panel administrativo del instituto.
        </p>

        <div className="space-y-4">
          <input
            type="email"
            placeholder="Correo"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-500"
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-500"
          />

          <button className="w-full bg-cyan-500 hover:bg-cyan-400 transition rounded-xl py-3 font-semibold text-slate-950">
            Ingresar
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;