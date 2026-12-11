import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function ClienteMisPedidos() {
  const [pedidos, setPedidos] = useState([]);
  useEffect(() => {
    api.get("/api/pedidos").then(({ data }) => setPedidos(data));
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-serif text-3xl font-bold mb-8">Mis Pedidos</h1>
      {pedidos.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">📦</p>
          <p className="text-muted mb-6">Aún no tienes pedidos</p>
          <Link to="/" className="btn-primary inline-block">
            Ver catálogo
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {pedidos.map((p) => (
            <div key={p._id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs text-muted mb-1">
                    {new Date(p.createdAt).toLocaleString("es-NI")}
                  </p>
                  <p className="text-xs text-muted font-mono">
                    #{p._id.slice(-8)}
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/30 capitalize">
                  {p.estado.replace("_", " ")}
                </span>
              </div>
              <div className="space-y-2 mb-4">
                {p.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-muted">
                      {i.nombre} (Talla {i.talla}) × {i.cantidad}
                    </span>
                    <span>
                      C$ {(i.precioUnitario * i.cantidad).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-3 border-t border-border">
                <span className="text-sm text-muted">Total</span>
                <span className="text-primary font-bold text-lg">
                  C$ {p.total?.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
