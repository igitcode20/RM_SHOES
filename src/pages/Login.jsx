import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, usuario } = useAuth();
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError("");
    try {
      const u = await login(correo, password);
      if (u.rol === "admin") navigate("/admin");
      else if (u.rol === "trabajador") navigate("/trabajador");
      else navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Credenciales incorrectas");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative bg-rm-bg">
      {/* Botón de volver al inicio flotante */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-rm-gray hover:text-rm-gold transition-colors flex items-center gap-2 text-sm font-medium"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
        Volver al Inicio
      </Link>

      <div className="w-full max-w-md">
        <div className="text-center mb-10 flex flex-col items-center justify-center">
          <img
            src="/logo.png"
            alt="RM Shoes Logo"
            className="h-28 md:h-32 object-contain mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <h1 className="font-serif text-3xl font-bold mb-2">Bienvenido</h1>
          <p className="text-rm-gray text-sm">
            Ingresa a tu cuenta de RM Shoes
          </p>
        </div>

        {usuario ? (
          <div className="card text-center space-y-4 bg-rm-card border-rm-border">
            <p className="text-rm-gray">
              Ya tienes una sesión activa como{" "}
              <span className="text-rm-gold font-bold">{usuario.nombre}</span>.
            </p>
            <button
              onClick={() => navigate("/")}
              className="btn-primary w-full"
            >
              Ir al Catálogo
            </button>
            <button
              onClick={() => {
                navigate("/");
                window.location.reload();
              }}
              className="btn-outline w-full"
            >
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Correo</label>
              <input
                type="text"
                className="input-field"
                placeholder="tu@correo.com"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Contraseña</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && (
              <p className="text-rm-danger text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={cargando}
            >
              {cargando ? "Entrando..." : "Iniciar sesión"}
            </button>
            <Link
              to="/registro"
              className="btn-outline w-full block text-center"
            >
              Crear cuenta nueva
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
