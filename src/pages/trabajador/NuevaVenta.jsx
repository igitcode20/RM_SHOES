import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function NuevaVenta() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [tallaSeleccionada, setTallaSeleccionada] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    // Cargamos todos los productos con stock
    api.get("/api/productos?limit=100").then(({ data }) => {
      setProductos(
        data.productos.filter(
          (p) => p.activo && p.tallas.some((t) => t.stock > 0),
        ),
      );
    });
  }, []);

  const productoObj = productos.find((p) => p._id === productoSeleccionado);
  const tallasDisponibles = productoObj
    ? productoObj.tallas.filter((t) => t.stock > 0)
    : [];

  const agregarAlCarrito = () => {
    if (!productoObj || !tallaSeleccionada)
      return alert("Selecciona producto y talla");

    const tallaObj = productoObj.tallas.find(
      (t) => t.talla === tallaSeleccionada,
    );
    if (tallaObj.stock < cantidad) return alert("No hay suficiente stock");

    const existe = carrito.find(
      (i) => i.producto === productoObj._id && i.talla === tallaSeleccionada,
    );
    if (existe) {
      setCarrito(
        carrito.map((i) =>
          i.producto === productoObj._id && i.talla === tallaSeleccionada
            ? { ...i, cantidad: i.cantidad + cantidad }
            : i,
        ),
      );
    } else {
      setCarrito([
        ...carrito,
        {
          producto: productoObj._id,
          nombre: productoObj.nombre,
          talla: tallaSeleccionada,
          cantidad,
          precioUnitario: productoObj.precio,
        },
      ]);
    }
    setProductoSeleccionado("");
    setTallaSeleccionada("");
    setCantidad(1);
  };

  const total = carrito.reduce((s, i) => s + i.precioUnitario * i.cantidad, 0);

  const registrarVenta = async () => {
    if (carrito.length === 0) return;
    try {
      await api.post("/api/pedidos/presencial", { items: carrito });
      setMensaje("✅ Venta registrada con éxito");
      setCarrito([]);
      setTimeout(() => navigate("/trabajador"), 2000);
    } catch (err) {
      alert(err.response?.data?.message || "Error al registrar venta");
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-rm-gold mb-2">
          Punto de Venta
        </p>
        <h1 className="font-serif text-3xl font-bold text-rm-white">
          Registrar Venta
        </h1>
      </div>

      {mensaje && (
        <div className="bg-rm-success/10 border border-rm-success text-rm-success p-3 rounded-xl mb-6 text-center">
          {mensaje}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Panel Izquierdo: Selección */}
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Seleccionar Producto</h2>

          <div className="space-y-4">
            <div>
              <label className="label">Producto</label>
              <select
                className="input-field"
                value={productoSeleccionado}
                onChange={(e) => {
                  setProductoSeleccionado(e.target.value);
                  setTallaSeleccionada("");
                }}
              >
                <option value="">-- Selecciona --</option>
                {productos.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.nombre} - C$ {p.precio}
                  </option>
                ))}
              </select>
            </div>

            {tallasDisponibles.length > 0 && (
              <div>
                <label className="label">Talla</label>
                <div className="flex flex-wrap gap-2">
                  {tallasDisponibles.map((t) => (
                    <button
                      key={t.talla}
                      onClick={() => setTallaSeleccionada(t.talla)}
                      className={`px-4 py-2 rounded-lg border font-medium ${tallaSeleccionada === t.talla ? "bg-rm-gold text-black border-rm-gold" : "bg-rm-panel border-rm-border text-white"}`}
                    >
                      {t.talla} ({t.stock})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="label">Cantidad</label>
              <input
                type="number"
                min="1"
                className="input-field"
                value={cantidad}
                onChange={(e) => setCantidad(Number(e.target.value))}
              />
            </div>

            <button
              onClick={agregarAlCarrito}
              className="btn-secondary w-full"
              disabled={!productoSeleccionado || !tallaSeleccionada}
            >
              + Añadir a la lista
            </button>
          </div>
        </div>

        {/* Panel Derecho: Resumen */}
        <div className="card flex flex-col h-full">
          <h2 className="text-lg font-semibold mb-4">Resumen de Venta</h2>

          <div className="flex-1 space-y-3 mb-4">
            {carrito.length === 0 ? (
              <p className="text-rm-gray text-sm text-center py-10">
                No hay productos añadidos
              </p>
            ) : (
              carrito.map((i, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center bg-rm-panel p-3 rounded-lg text-sm"
                >
                  <div>
                    <p className="font-medium">{i.nombre}</p>
                    <p className="text-rm-gray text-xs">
                      Talla {i.talla} × {i.cantidad}
                    </p>
                  </div>
                  <p className="font-bold text-rm-gold">
                    C$ {i.precioUnitario * i.cantidad}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="border-t border-rm-border pt-4 mt-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-rm-gray">Total:</span>
              <span className="text-2xl font-bold text-rm-gold">
                C$ {total.toLocaleString()}
              </span>
            </div>
            <button
              onClick={registrarVenta}
              disabled={carrito.length === 0}
              className="btn-primary w-full"
            >
              Registrar Venta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
