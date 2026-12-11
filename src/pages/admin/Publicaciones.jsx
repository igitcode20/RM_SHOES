import { useEffect, useState } from "react";
import api, { getImagenUrl } from "../../api/axios";

export default function AdminPublicaciones() {
  const [pubs, setPubs] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    descripcion: "",
    tipo: "imagen",
  });
  const [archivo, setArchivo] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [editandoId, setEditandoId] = useState(null); // Para saber si editamos

  const cargar = () =>
    api.get("/api/publicaciones").then(({ data }) => setPubs(data));

  useEffect(() => {
    cargar();
  }, []);

  const handleEditar = (p) => {
    setForm({ titulo: p.titulo, descripcion: p.descripcion, tipo: p.tipo });
    setArchivo(null);
    setEditandoId(p._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setForm({ titulo: "", descripcion: "", tipo: "imagen" });
    setArchivo(null);
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (!archivo && !editandoId) return alert("Selecciona un archivo");

    setCargando(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (archivo) fd.append("archivo", archivo);

    try {
      if (editandoId) {
        // Actualizar (PUT)
        await api.put(`/api/publicaciones/${editandoId}`, fd);
      } else {
        // Crear (POST)
        await api.post("/api/publicaciones", fd);
      }
      cancelarEdicion();
      cargar();
    } catch (err) {
      alert("Error al guardar la publicación");
    } finally {
      setCargando(false);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Estás seguro de eliminar esta publicación?")) return;
    try {
      await api.delete(`/api/publicaciones/${id}`);
      cargar();
    } catch (err) {
      alert("Error al eliminar");
    }
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
          Contenido
        </p>
        <h1 className="font-serif text-3xl font-bold">
          {editandoId ? "Editar Publicación" : "Publicaciones"}
        </h1>
      </div>

      <form onSubmit={guardar} className="card mb-8 space-y-3">
        <div>
          <label className="label">Título</label>
          <input
            className="input-field"
            value={form.titulo}
            onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label">Descripción</label>
          <textarea
            className="input-field"
            rows={2}
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
          />
        </div>
        <div>
          <label className="label">Tipo</label>
          <select
            className="input-field"
            value={form.tipo}
            onChange={(e) => setForm({ ...form, tipo: e.target.value })}
          >
            <option value="imagen">Imagen</option>
            <option value="video">Video</option>
          </select>
        </div>
        <div>
          <label className="label">
            Archivo{" "}
            {editandoId && "(Opcional, deja vacío para mantener el actual)"}
          </label>
          <input
            type="file"
            accept={form.tipo === "video" ? "video/*" : "image/*"}
            onChange={(e) => setArchivo(e.target.files[0])}
            className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-rm-panel file:text-white"
            required={!editandoId} // Solo obligatorio si es nueva
          />
        </div>

        <div className="flex gap-3 mt-4">
          <button
            type="submit"
            className="btn-primary flex-1"
            disabled={cargando}
          >
            {cargando ? "Guardando..." : editandoId ? "Actualizar" : "Publicar"}
          </button>
          {editandoId && (
            <button
              type="button"
              onClick={cancelarEdicion}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {pubs.map((p) => (
          <div key={p._id} className="card p-0 overflow-hidden flex flex-col">
            <div className="relative aspect-square bg-rm-panel">
              {p.tipo === "imagen" ? (
                <img
                  src={getImagenUrl(p.archivoId)}
                  className="w-full h-full object-cover"
                  alt={p.titulo}
                />
              ) : (
                <video
                  src={getImagenUrl(p.archivoId)}
                  controls
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-3 flex flex-col flex-1">
              <h4 className="font-medium text-sm mb-2 flex-1">{p.titulo}</h4>

              {/* BOTONES DE ACCIÓN */}
              <div className="flex gap-2 mt-auto pt-3 border-t border-rm-border">
                <button
                  onClick={() => handleEditar(p)}
                  className="flex-1 bg-rm-panel text-white hover:bg-rm-border text-xs font-medium py-2 rounded-lg transition-colors"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminar(p._id)}
                  className="flex-1 bg-rm-danger/10 text-rm-danger border border-rm-danger/20 hover:bg-rm-danger hover:text-white text-xs font-medium py-2 rounded-lg transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pubs.length === 0 && (
        <div className="text-center py-20 text-rm-gray">
          No hay publicaciones aún. ¡Crea la primera!
        </div>
      )}
    </div>
  );
}
