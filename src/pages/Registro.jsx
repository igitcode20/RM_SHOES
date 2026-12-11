import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DEPARTAMENTOS = [
  "Juigalpa",
  "Santo Tomás",
  "La Libertad",
  "El Ayote",
  "Acoyapa",
  "Santo Domingo",
  "Managua",
  "Nueva Guinea",
  "Boaco",
];

export default function Registro() {
  const { registro, usuario } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    departamento: "Juigalpa",
    password: "",
    confirmar: "",
  });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmar)
      return setError("Las contraseñas no coinciden");
    if (form.password.length < 6) return setError("Mínimo 6 caracteres");
    setCargando(true);
    try {
      const { confirmar, ...datos } = form;
      await registro(datos);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Error al registrarse");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative bg-rm-bg">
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

      <div className="w-full max-w-lg">
        <div className="text-center mb-10 flex flex-col items-center justify-center">
          <img
            src="/logo.png"
            alt="RM Shoes Logo"
            className="h-24 md:h-28 object-contain mb-4 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <h1 className="font-serif text-3xl font-bold mb-2">Crear Cuenta</h1>
          <p className="text-rm-gray text-sm">Únete a la familia RM Shoes</p>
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
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Nombre</label>
                <input
                  className="input-field"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="label">Apellido</label>
                <input
                  className="input-field"
                  value={form.apellido}
                  onChange={(e) =>
                    setForm({ ...form, apellido: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div>
              <label className="label">Correo</label>
              <input
                type="email"
                className="input-field"
                value={form.correo}
                onChange={(e) => setForm({ ...form, correo: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Teléfono</label>
              <input
                type="tel"
                className="input-field"
                value={form.telefono}
                onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Departamento</label>
              <select
                className="input-field"
                value={form.departamento}
                onChange={(e) =>
                  setForm({ ...form, departamento: e.target.value })
                }
              >
                {DEPARTAMENTOS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Contraseña</label>
              <input
                type="password"
                className="input-field"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Confirmar Contraseña</label>
              <input
                type="password"
                className="input-field"
                value={form.confirmar}
                onChange={(e) =>
                  setForm({ ...form, confirmar: e.target.value })
                }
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
              {cargando ? "Creando..." : "Registrarse"}
            </button>
            <Link
              to="/login"
              className="block text-center text-rm-gray text-sm hover:text-rm-white mt-4"
            >
              Ya tengo cuenta
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
