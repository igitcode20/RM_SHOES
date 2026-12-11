import { useEffect, useState } from "react";
import api, { getImagenUrl } from "../../api/axios";

export default function AdminProductos() {
  const [productos, setProductos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [editandoId, setEditandoId] = useState(null); // Para saber si editamos o creamos
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const formInicial = {
    nombre: "",
    categoria: "Zapato",
    estilo: "",
    precio: "",
    descripcion: "",
    estado: "Disponible",
    descuento: 0,
    tallas: [{ talla: "40", stock: 10 }],
  };
  const [form, setForm] = useState(formInicial);
  const [imagenes, setImagenes] = useState([]);

  const cargar = () =>
    api
      .get("/api/productos?limit=100")
      .then(({ data }) => setProductos(data.productos || []));
  useEffect(() => {
    cargar();
  }, []);

  const handleEditar = (p) => {
    setForm({
      nombre: p.nombre,
      categoria: p.categoria,
      estilo: p.estilo,
      precio: p.precio,
      descripcion: p.descripcion || "",
      estado: p.estado,
      descuento: p.descuento || 0,
      tallas: p.tallas,
    });
    setEditandoId(p._id);
    setImagenes([]); // Reiniciamos las imágenes para subir nuevas si quiere
    setMostrarForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) =>
      fd.append(k, k === "tallas" ? JSON.stringify(v) : v),
    );
    imagenes.forEach((img) => fd.append("imagenes", img));

    try {
      if (editandoId) {
        await api.put(`/api/productos/${editandoId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMensaje("Producto actualizado");
      } else {
        await api.post("/api/productos", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMensaje("Producto creado");
      }
      setMostrarForm(false);
      setEditandoId(null);
      setForm(formInicial);
      setImagenes([]);
      cargar();
      setTimeout(() => setMensaje(""), 3000);
    } catch (err) {
      alert(err.response?.data?.message || "Error al guardar");
    } finally {
      setCargando(false);
    }
  };

  const eliminar = async (id) => {
    if (!confirm("¿Desactivar producto?")) return;
    await api.delete(`/api/productos/${id}`);
    cargar();
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {mensaje && (
        <div className="bg-rm-success/10 border border-rm-success text-rm-success p-3 rounded-xl mb-6 text-center">
          {mensaje}
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-rm-gold mb-2">
            Catálogo
          </p>
          <h1 className="font-serif text-3xl font-bold text-rm-white">
            Productos
          </h1>
        </div>
        <button
          onClick={() => {
            setMostrarForm(!mostrarForm);
            setEditandoId(null);
            setForm(formInicial);
          }}
          className="btn-primary w-full md:w-auto"
        >
          {mostrarForm ? "Cancelar" : "+ Nuevo Producto"}
        </button>
      </div>

      {mostrarForm && (
        <form
          onSubmit={handleSubmit}
          className="card mb-8 space-y-4 bg-rm-card border-rm-border"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            {editandoId ? "Editar Producto" : "Nuevo Producto"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <label className="label">Categoría</label>
              <select
                className="input-field"
                value={form.categoria}
                onChange={(e) =>
                  setForm({ ...form, categoria: e.target.value })
                }
              >
                {[
                  "Zapato",
                  "Pantalón",
                  "Camisa",
                  "Gorra",
                  "Calceta",
                  "Chinela",
                ].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Estilo</label>
              <input
                className="input-field"
                value={form.estilo}
                onChange={(e) => setForm({ ...form, estilo: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Precio (C$)</label>
              <input
                type="number"
                className="input-field"
                value={form.precio}
                onChange={(e) => setForm({ ...form, precio: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Estado</label>
              <select
                className="input-field"
                value={form.estado}
                onChange={(e) => setForm({ ...form, estado: e.target.value })}
              >
                {["Disponible", "Pocas unidades", "Agotado", "Promoción"].map(
                  (e) => (
                    <option key={e}>{e}</option>
                  ),
                )}
              </select>
            </div>
            <div>
              <label className="label">Descuento %</label>
              <input
                type="number"
                className="input-field"
                value={form.descuento}
                onChange={(e) =>
                  setForm({ ...form, descuento: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="label">Descripción</label>
            <textarea
              className="input-field"
              rows={3}
              value={form.descripcion}
              onChange={(e) =>
                setForm({ ...form, descripcion: e.target.value })
              }
            />
          </div>

          <div>
            <label className="label">Tallas y stock</label>
            {form.tallas.map((t, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input
                  placeholder="Talla"
                  className="input-field"
                  value={t.talla}
                  onChange={(e) => {
                    const n = [...form.tallas];
                    n[i].talla = e.target.value;
                    setForm({ ...form, tallas: n });
                  }}
                />
                <input
                  type="number"
                  placeholder="Stock"
                  className="input-field"
                  value={t.stock}
                  onChange={(e) => {
                    const n = [...form.tallas];
                    n[i].stock = +e.target.value;
                    setForm({ ...form, tallas: n });
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      tallas: form.tallas.filter((_, idx) => idx !== i),
                    })
                  }
                  className="btn-secondary px-4 text-rm-danger"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  tallas: [...form.tallas, { talla: "", stock: 0 }],
                })
              }
              className="text-rm-gold text-sm font-medium mt-2"
            >
              + Añadir talla
            </button>
          </div>

          <div>
            <label className="label">
              Imágenes (máx 4) {editandoId && "- Sube nuevas para reemplazar"}
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) =>
                setImagenes(Array.from(e.target.files).slice(0, 4))
              }
              className="text-sm text-rm-gray file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-rm-gold file:text-black hover:file:bg-rm-gold-light"
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={cargando}
          >
            {cargando
              ? "Guardando..."
              : editandoId
                ? "Actualizar Producto"
                : "Guardar Producto"}
          </button>
        </form>
      )}

      {/* Grid Móvil Optimizado (2 columnas en cel) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
        {productos.map((p) => (
          <div
            key={p._id}
            className="card p-3 flex flex-col bg-rm-card border-rm-border"
          >
            <div className="aspect-square rounded-xl overflow-hidden bg-rm-panel mb-3 relative">
              {p.imagenes?.[0] ? (
                <img
                  src={getImagenUrl(p.imagenes[0])}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl">
                  👟
                </div>
              )}
            </div>
            <p className="text-[10px] text-rm-gray uppercase tracking-widest">
              {p.categoria}
            </p>
            <h4 className="font-medium text-sm text-white truncate">
              {p.nombre}
            </h4>
            <p className="text-rm-gold font-bold text-base mt-1">
              C$ {p.precio?.toLocaleString()}
            </p>

            <div className="flex gap-2 mt-4 mt-auto">
              <button
                onClick={() => handleEditar(p)}
                className="flex-1 btn-secondary py-2 text-xs"
              >
                Editar
              </button>
              <button
                onClick={() => eliminar(p._id)}
                className="btn-secondary py-2 px-3 text-rm-danger hover:bg-rm-danger/10 hover:border-rm-danger"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
