import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api, { getImagenUrl } from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

export default function ProductoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { agregar } = useCarrito();
  const [data, setData] = useState(null);
  const [talla, setTalla] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [imgActiva, setImgActiva] = useState(0);
  const [resena, setResena] = useState({ calificacion: 5, comentario: "" });
  const [enviando, setEnviando] = useState(false);

  const cargar = async () => {
    const { data } = await api.get(`/api/productos/${id}`);
    setData(data);
    const disp = data.producto.tallas.find((t) => t.stock > 0);
    setTalla(disp ? disp.talla : data.producto.tallas[0]?.talla);
  };

  useEffect(() => {
    cargar();
  }, [id]);

  if (!data)
    return <div className="text-center py-20 text-muted">Cargando...</div>;

  const { producto, resenas, promedio } = data;
  const tallaObj = producto.tallas.find((t) => t.talla === talla);

  const handleAgregar = () => {
    if (!usuario) return navigate("/login");
    if (!tallaObj || tallaObj.stock === 0) return;
    agregar(producto, talla, cantidad);
    navigate("/carrito");
  };

  const enviarResena = async (e) => {
    e.preventDefault();
    if (!usuario) return navigate("/login");
    setEnviando(true);
    try {
      await api.post(`/api/productos/${id}/resena`, resena);
      await cargar();
      setResena({ calificacion: 5, comentario: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div>
      <button onClick={() => navigate(-1)} className="btn-ghost mb-6 text-sm">
        ← Volver al catálogo
      </button>

      <div className="grid md:grid-cols-2 gap-8 md:gap-16">
        {/* IMÁGENES */}
        <div>
          <div className="aspect-square bg-card rounded-3xl overflow-hidden border border-border">
            {producto.imagenes?.[imgActiva] ? (
              <img
                src={getImagenUrl(producto.imagenes[imgActiva])}
                alt={producto.nombre}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl">
                👟
              </div>
            )}
          </div>
          {producto.imagenes?.length > 1 && (
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {producto.imagenes.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setImgActiva(i)}
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition ${imgActiva === i ? "border-primary" : "border-transparent opacity-50 hover:opacity-100"}`}
                >
                  <img
                    src={getImagenUrl(img)}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFO */}
        <div className="flex flex-col">
          <p className="text-xs uppercase tracking-[0.3em] text-primary mb-3">
            {producto.categoria} · {producto.estilo}
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4">
            {producto.nombre}
          </h1>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-primary">
              {"★".repeat(Math.round(promedio))}
              {"☆".repeat(5 - Math.round(promedio))}
            </span>
            <span className="text-muted text-sm">
              ({resenas.length} reseñas)
            </span>
          </div>
          <p className="text-3xl font-semibold text-primary mb-6">
            C$ {producto.precio?.toLocaleString()}
          </p>
          <p className="text-muted leading-relaxed mb-8">
            {producto.descripcion || "Sin descripción."}
          </p>

          <div className="mb-6">
            <div className="flex justify-between mb-3">
              <span className="text-sm font-medium">Talla</span>
              <span className="text-xs text-muted">
                {tallaObj?.stock || 0} disponibles
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {producto.tallas.map((t) => (
                <button
                  key={t.talla}
                  onClick={() => setTalla(t.talla)}
                  disabled={t.stock === 0}
                  className={`w-12 h-12 rounded-lg border font-medium transition ${talla === t.talla ? "bg-primary text-black border-primary" : "border-border text-white hover:border-primary"} ${t.stock === 0 ? "opacity-30 line-through cursor-not-allowed" : ""}`}
                >
                  {t.talla}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 mb-8">
            <div className="flex items-center border border-border rounded-lg bg-card">
              <button
                onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                className="px-4 py-3 text-muted hover:text-white"
              >
                −
              </button>
              <span className="w-10 text-center font-medium">{cantidad}</span>
              <button
                onClick={() => setCantidad(cantidad + 1)}
                className="px-4 py-3 text-muted hover:text-white"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAgregar}
              disabled={!tallaObj || tallaObj.stock === 0}
              className="btn-primary flex-1"
            >
              Añadir al Carrito
            </button>
          </div>
        </div>
      </div>

      {/* RESEÑAS */}
      <div className="mt-16 pt-12 border-t border-border">
        <h2 className="font-serif text-2xl font-bold mb-8">
          Reseñas de clientes
        </h2>
        {usuario?.rol === "cliente" && (
          <form onSubmit={enviarResena} className="card mb-8">
            <p className="label">Tu calificación</p>
            <div className="flex gap-1 mb-4 text-3xl">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  onClick={() => setResena({ ...resena, calificacion: n })}
                  className={
                    n <= resena.calificacion ? "text-primary" : "text-border"
                  }
                >
                  ★
                </button>
              ))}
            </div>
            <textarea
              placeholder="Cuéntanos tu experiencia..."
              className="input-field mb-3"
              rows={3}
              value={resena.comentario}
              onChange={(e) =>
                setResena({ ...resena, comentario: e.target.value })
              }
            />
            <button type="submit" className="btn-primary" disabled={enviando}>
              {enviando ? "Enviando..." : "Publicar reseña"}
            </button>
          </form>
        )}
        <div className="space-y-3">
          {resenas.length === 0 ? (
            <p className="text-muted text-sm">
              Aún no hay reseñas. ¡Sé el primero!
            </p>
          ) : (
            resenas.map((r) => (
              <div key={r._id} className="card">
                <div className="flex justify-between mb-2">
                  <span className="font-medium">
                    {r.cliente?.nombre} {r.cliente?.apellido}
                  </span>
                  <span className="text-primary">
                    {"★".repeat(r.calificacion)}
                    {"☆".repeat(5 - r.calificacion)}
                  </span>
                </div>
                <p className="text-muted text-sm">{r.comentario}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
