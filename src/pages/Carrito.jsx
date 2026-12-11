import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getImagenUrl } from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

export default function Carrito() {
  const { items, quitar, cambiarCantidad, total, limpiar } = useCarrito();
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [procesando, setProcesando] = useState(false);

  const handlePagar = async () => {
    if (!usuario) return navigate("/login");
    setProcesando(true);
    try {
      const payload = {
        items: items.map((i) => ({
          producto: i.producto._id,
          talla: i.talla,
          cantidad: i.cantidad,
        })),
      };
      const { data } = await api.post("/api/pedidos", payload);
      await api.post(`/api/pedidos/${data.pedido._id}/confirmar`);
      window.open(data.linkWhatsApp, "_blank");
      limpiar();
      navigate("/mis-pedidos");
    } catch (err) {
      alert(err.response?.data?.message || "Error al procesar el pedido");
    } finally {
      setProcesando(false);
    }
  };

  if (items.length === 0)
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-6">🛒</p>
        <h2 className="font-serif text-2xl font-bold mb-2">
          Tu carrito está vacío
        </h2>
        <p className="text-muted mb-8">Agrega productos para continuar</p>
        <button onClick={() => navigate("/")} className="btn-primary">
          Ver catálogo
        </button>
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-3xl font-bold mb-8">Mi Carrito</h1>

      <div className="space-y-3 mb-8">
        {items.map((item, idx) => (
          <div key={idx} className="card flex gap-4 items-center">
            <div className="w-20 h-20 rounded-lg overflow-hidden bg-bg flex-shrink-0">
              {item.producto.imagenes?.[0] ? (
                <img
                  src={getImagenUrl(item.producto.imagenes[0])}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl">
                  👟
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{item.producto.nombre}</p>
              <p className="text-xs text-muted">Talla {item.talla}</p>
              <p className="text-primary font-semibold mt-1">
                C$ {item.producto.precio?.toLocaleString()}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => quitar(item.producto._id, item.talla)}
                className="text-muted hover:text-danger transition text-sm"
              >
                ✕
              </button>
              <div className="flex items-center bg-bg border border-border rounded-lg">
                <button
                  onClick={() =>
                    cambiarCantidad(
                      item.producto._id,
                      item.talla,
                      item.cantidad - 1,
                    )
                  }
                  className="px-3 py-1 text-muted hover:text-white"
                >
                  −
                </button>
                <span className="px-2 text-sm">{item.cantidad}</span>
                <button
                  onClick={() =>
                    cambiarCantidad(
                      item.producto._id,
                      item.talla,
                      item.cantidad + 1,
                    )
                  }
                  className="px-3 py-1 text-muted hover:text-white"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <span className="text-muted">Total a pagar:</span>
          <span className="text-3xl font-bold text-primary">
            C$ {total.toLocaleString()}
          </span>
        </div>
        <button
          onClick={handlePagar}
          disabled={procesando}
          className="btn-primary w-full bg-[#25D366] hover:bg-[#1ebe5a]"
        >
          {procesando ? "Procesando..." : "💬 Pagar por WhatsApp"}
        </button>
      </div>
    </div>
  );
}
