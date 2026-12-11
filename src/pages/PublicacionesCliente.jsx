import { useEffect, useState } from "react";
import api, { getImagenUrl } from "../api/axios";

export default function PublicacionesCliente() {
  const [pubs, setPubs] = useState([]);
  useEffect(() => {
    api.get("/api/publicaciones").then(({ data }) => setPubs(data));
  }, []);

  return (
    <div>
      <div className="mb-10">
        <h1 className="font-serif text-3xl font-bold mb-2">Galería</h1>
        <p className="text-muted">
          Momentos reales de RM Shoes y nuestros clientes
        </p>
      </div>
      {pubs.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">📸</p>
          <p className="text-muted">Aún no hay publicaciones</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {pubs.map((p) => (
            <div key={p._id} className="card p-0 overflow-hidden">
              {p.tipo === "imagen" ? (
                <img
                  src={getImagenUrl(p.archivoId)}
                  className="w-full aspect-square object-cover"
                />
              ) : (
                <video
                  src={getImagenUrl(p.archivoId)}
                  controls
                  className="w-full aspect-square object-cover"
                />
              )}
              <div className="p-4">
                <h4 className="font-medium mb-1">{p.titulo}</h4>
                <p className="text-xs text-muted">{p.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
