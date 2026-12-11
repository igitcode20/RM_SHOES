import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminVentas() {
  const [ventas, setVentas] = useState([]);

  useEffect(() => {
    // Asumimos que el backend tiene un endpoint para ver todas las ventas
    api.get("/api/pedidos").then(({ data }) => {
      // Filtramos las ventas que no son de clientes (vendedor asignado)
      setVentas(data.filter((v) => v.vendedor));
    });
  }, []);

  return (
    <div>
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-rm-gold mb-2">
          Registro
        </p>
        <h1 className="font-serif text-3xl font-bold">
          Ventas de Trabajadores
        </h1>
      </div>

      <div className="space-y-3">
        {ventas.map((v) => (
          <div key={v._id} className="card flex justify-between items-center">
            <div>
              <p className="font-medium text-white">
                {v.vendedor?.nombre} {v.vendedor?.apellido}
              </p>
              <p className="text-sm text-rm-gray">
                Vendió:{" "}
                {v.items.map((i) => `${i.cantidad}x ${i.nombre}`).join(", ")}
              </p>
              <p className="text-xs text-rm-gray mt-1">
                {new Date(v.createdAt).toLocaleString("es-NI")}
              </p>
            </div>
            <p className="text-rm-gold font-bold text-lg">
              C$ {v.total?.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
