import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    departamento: "Juigalpa",
    password: "",
  });

  const cargar = () =>
    api.get("/api/usuarios").then(({ data }) => setUsuarios(data));
  useEffect(() => {
    cargar();
  }, []);

  const crear = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/auth/trabajador", form);
      setForm({
        nombre: "",
        apellido: "",
        correo: "",
        telefono: "",
        departamento: "Juigalpa",
        password: "",
      });
      setMostrarForm(false);
      cargar();
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  const toggle = async (id) => {
    await api.put(`/api/usuarios/${id}/bloqueo`);
    cargar();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
            Administración
          </p>
          <h1 className="font-serif text-3xl font-bold">Usuarios</h1>
          <p className="text-muted text-sm mt-1">
            {usuarios.length} registrados
          </p>
        </div>
        <button
          onClick={() => setMostrarForm(!mostrarForm)}
          className="btn-primary"
        >
          + Trabajador
        </button>
      </div>

      {mostrarForm && (
        <form onSubmit={crear} className="card mb-6 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              className="input-field"
              placeholder="Nombre"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
            <input
              className="input-field"
              placeholder="Apellido"
              value={form.apellido}
              onChange={(e) => setForm({ ...form, apellido: e.target.value })}
              required
            />
            <input
              className="input-field"
              type="email"
              placeholder="Correo"
              value={form.correo}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
              required
            />
            <input
              className="input-field"
              placeholder="Teléfono"
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              required
            />
            <input
              className="input-field"
              type="password"
              placeholder="Contraseña"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Crear Trabajador
          </button>
        </form>
      )}

      <div className="space-y-2">
        {usuarios.map((u) => (
          <div
            key={u._id}
            className="card flex justify-between items-center flex-wrap gap-3"
          >
            <div>
              <p className="font-medium">
                {u.nombre} {u.apellido}
              </p>
              <p className="text-xs text-muted">
                {u.correo} ·{" "}
                <span className="text-primary capitalize">{u.rol}</span>
              </p>
            </div>
            {u.rol !== "admin" && (
              <button
                onClick={() => toggle(u._id)}
                className={
                  u.bloqueado ? "btn-outline" : "btn-ghost text-danger"
                }
              >
                {u.bloqueado ? "Desbloquear" : "Bloquear"}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
