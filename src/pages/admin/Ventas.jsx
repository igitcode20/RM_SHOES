import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminVentas() {
  const [ventas, setVentas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Pedimos todos los pedidos al backend
    api
      .get("/api/pedidos")
      .then(({ data }) => {
        // Filtramos solo los que tienen vendedor asignado (ventas presenciales)
        const ventasPresenciales = data.filter((v) => v.vendedor);
        setVentas(ventasPresenciales);
      })
      .catch((err) => console.error("Error cargando ventas:", err))
      .finally(() => setCargando(false));
  }, []);

  if (cargando)
    return (
      <div className="text-center py-20 text-rm-gray">Cargando ventas...</div>
    );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-rm-gold mb-2">
          Historial
        </p>
        <h1 className="font-serif text-3xl font-bold text-rm-white">
          Ventas de Trabajadores
        </h1>
        <p className="text-rm-gray text-sm mt-1">
          Registro de ventas presenciales
        </p>
      </div>

      {ventas.length === 0 ? (
        <div className="card text-center py-16 bg-rm-card border-rm-border">
          <p className="text-4xl mb-4">🛒</p>
          <p className="text-rm-gray">
            Aún no hay ventas registradas por trabajadores.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {ventas.map((v) => (
            <div
              key={v._id}
              className="card flex flex-col md:flex-row justify-between md:items-center gap-4 bg-rm-card border-rm-border"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-rm-gold/10 text-rm-gold text-xs font-bold px-2 py-0.5 rounded border border-rm-gold/20">
                    Vendedor: {v.vendedor?.nombre} {v.vendedor?.apellido}
                  </span>
                </div>
                <p className="text-sm text-rm-white mt-2">
                  {v.items
                    .map((i) => `${i.cantidad}x ${i.nombre} (Talla ${i.talla})`)
                    .join(", ")}
                </p>
                <p className="text-xs text-rm-gray mt-2">
                  {new Date(v.createdAt).toLocaleString("es-NI")}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-xs text-rm-gray uppercase tracking-widest mb-1">
                  Total
                </p>
                <p className="text-2xl font-bold text-rm-gold">
                  C$ {v.total?.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
