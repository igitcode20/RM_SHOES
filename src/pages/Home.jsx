import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getImagenUrl } from "../api/axios";

export default function Home() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    setCargando(true);
    const t = setTimeout(() => {
      api
        .get(`/api/productos?search=${busqueda}&limit=50`)
        .then(({ data }) => setProductos(data.productos || []))
        .finally(() => setCargando(false));
    }, 300);
    return () => clearTimeout(t);
  }, [busqueda]);

  return (
    <div>
      {/* HERO CON FONDO DE ZAPATOS */}
      <div className="relative w-full h-[65vh] md:h-[75vh] flex items-center justify-center mb-16 rounded-3xl overflow-hidden border border-rm-border shadow-2xl">
        {/* Imagen de fondo con zapatos */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2020&auto=format&fit=crop")',
          }}
        ></div>

        {/* Capa oscura con gradiente para resaltar el texto */}
        <div className="absolute inset-0 bg-gradient-to-b from-rm-bg/80 via-rm-bg/60 to-rm-bg"></div>

        {/* Iconos de zapatos decorativos de fondo */}
        <div className="absolute top-10 right-10 opacity-10 text-9xl">👟</div>
        <div className="absolute bottom-10 left-10 opacity-10 text-9xl">👞</div>

        {/* Contenido del Hero */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-[0.4em] text-rm-gold mb-4 font-bold drop-shadow-lg">
            Nueva Colección
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight text-white drop-shadow-2xl">
            Camina con <span className="text-rm-gold italic">Estilo</span>
          </h1>
          <p className="text-rm-gray text-base md:text-xl max-w-2xl mx-auto mb-10 drop-shadow-lg">
            Descubre nuestra colección exclusiva de calzado. Calidad premium en
            cada paso.
          </p>

          {/* Barra de búsqueda estilizada */}
          <div className="relative max-w-md mx-auto">
            <input
              type="text"
              placeholder="Buscar por nombre o estilo..."
              className="w-full bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-full py-4 pl-12 pr-4 outline-none focus:border-rm-gold focus:ring-1 focus:ring-rm-gold transition-all placeholder-rm-gray"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <svg
              className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-rm-gray"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* GRID DE PRODUCTOS */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-bold text-rm-white mb-6">
          Catálogo Completo
        </h2>

        {cargando ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-rm-gold border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : productos.length === 0 ? (
          <div className="text-center py-20 bg-rm-card rounded-2xl border border-rm-border">
            <p className="text-4xl mb-4">👟</p>
            <p className="text-rm-gray">No hay productos disponibles</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {productos.map((p) => (
              <Link
                key={p._id}
                to={`/producto/${p._id}`}
                className="group flex flex-col"
              >
                <div className="aspect-[4/5] bg-rm-card rounded-2xl overflow-hidden mb-3 border border-rm-border group-hover:border-rm-gold/50 transition-all relative">
                  {p.imagenes?.[0] ? (
                    <img
                      src={getImagenUrl(p.imagenes[0])}
                      alt={p.nombre}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      👟
                    </div>
                  )}
                  {p.estado === "Promoción" && (
                    <span className="absolute top-3 left-3 bg-rm-gold text-black text-[10px] font-bold uppercase px-2 py-1 rounded">
                      Oferta
                    </span>
                  )}
                  {p.estado === "Pocas unidades" && (
                    <span className="absolute top-3 left-3 bg-rm-danger text-white text-[10px] font-bold uppercase px-2 py-1 rounded">
                      Últimas
                    </span>
                  )}
                </div>
                <p className="text-xs uppercase tracking-widest text-rm-gray mb-1">
                  {p.categoria}
                </p>
                <h3 className="font-medium text-rm-white truncate mb-1">
                  {p.nombre}
                </h3>
                <p className="text-rm-gold font-semibold text-lg">
                  C$ {p.precio?.toLocaleString()}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
