import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminPedidos() {
  const [pedidos, setPedidos] = useState([]);
  const cargar = () =>
    api.get("/api/pedidos").then(({ data }) => setPedidos(data));
  useEffect(() => {
    cargar();
  }, []);

  const cambiarEstado = async (id, estado) => {
    await api.put(`/api/pedidos/${id}/estado`, { estado });
    cargar();
  };

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
          Ventas
        </p>
        <h1 className="font-serif text-3xl font-bold">Pedidos</h1>
        <p className="text-muted text-sm mt-1">{pedidos.length} total</p>
      </div>
      <div className="space-y-3">
        {pedidos.map((p) => (
          <div key={p._id} className="card">
            <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
              <div>
                <p className="font-medium">
                  {p.cliente?.nombre} {p.cliente?.apellido}
                </p>
                <p className="text-xs text-muted">
                  {new Date(p.createdAt).toLocaleString("es-NI")}
                </p>
              </div>
              <p className="text-primary font-bold text-lg">
                C$ {p.total?.toLocaleString()}
              </p>
            </div>
            <div className="bg-bg rounded-lg p-3 mb-4 space-y-1">
              {p.items.map((i, idx) => (
                <p key={idx} className="text-sm text-muted">
                  {i.cantidad}× {i.nombre} (Talla {i.talla})
                </p>
              ))}
            </div>
            <select
              value={p.estado}
              onChange={(e) => cambiarEstado(p._id, e.target.value)}
              className="input-field py-2 text-sm w-auto"
            >
              {[
                "pendiente",
                "pagado_whatsapp",
                "enviado",
                "entregado",
                "cancelado",
              ].map((e) => (
                <option key={e} value={e}>
                  {e.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
