export default function SobreNosotros() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* CABECERA */}
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.3em] text-rm-gold mb-3 font-bold">
          Quiénes somos
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-rm-white">
          RM Shoes
        </h1>
        <p className="text-rm-gray text-lg leading-relaxed max-w-2xl mx-auto">
          Tu tienda de calzado urbano y sneakers en Juigalpa. Traemos los
          mejores estilos (Nike, Puma, Bapesta y más) con envíos a toda
          Nicaragua.
        </p>
      </div>

      {/* TARJETAS DE VALORES */}
      <div className="grid md:grid-cols-3 gap-4 mb-12">
        {[
          {
            icon: "👟",
            title: "Calidad Premium",
            desc: "Solo las mejores marcas y materiales.",
          },
          {
            icon: "🚚",
            title: "Envío Nacional",
            desc: "Llegamos a todo Nicaragua.",
          },
          { icon: "💯", title: "Garantía Real", desc: "Compra 100% segura." },
        ].map((v, i) => (
          <div
            key={i}
            className="card text-center bg-rm-card border-rm-border p-6"
          >
            <p className="text-4xl mb-3">{v.icon}</p>
            <h3 className="font-serif text-lg font-bold mb-2 text-rm-white">
              {v.title}
            </h3>
            <p className="text-rm-gray text-sm">{v.desc}</p>
          </div>
        ))}
      </div>

      {/* INFORMACIÓN DE CONTACTO (ESTILO GOOGLE MAPS) */}
      <div className="bg-rm-card border border-rm-border rounded-3xl p-6 md:p-10 shadow-xl">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Lado Izquierdo: Mapa / Foto de la tienda */}
          <div className="w-full md:w-1/2 h-64 md:h-auto rounded-2xl overflow-hidden bg-rm-panel border border-rm-border relative">
            {/* Aquí podrías poner una foto de tu tienda, por ahora va un icono de mapa */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-rm-gray bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Juigalpa,Nicaragua&zoom=15&size=600x400&maptype=roadmap&style=feature:all|element:geometry|color:0x242f3e&style=feature:all|element:labels.text.stroke|color:0x242f3e&style=feature:all|element:labels.text.fill|color:0x746855')] bg-cover bg-center opacity-40"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-5xl mb-2">📍</p>
              <p className="text-rm-white font-bold bg-rm-bg/80 px-4 py-2 rounded-lg backdrop-blur-sm">
                Juigalpa, Chontales
              </p>
            </div>
          </div>

          {/* Lado Derecho: Información */}
          <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
            {/* Dirección */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-rm-gold/10 flex items-center justify-center text-rm-gold text-xl flex-shrink-0">
                📍
              </div>
              <div>
                <h4 className="font-bold text-rm-white mb-1">Dirección</h4>
                <p className="text-rm-gray text-sm leading-relaxed">
                  Del Puente El Santuario, 2½ cuadras al este.
                  <br />
                  Juigalpa, Chontales, Nicaragua.
                </p>
                <a
                  href="https://share.google/rT74vZFn6qilLiwZ3"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-xs font-bold text-rm-gold hover:underline"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            {/* Teléfono */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-rm-gold/10 flex items-center justify-center text-rm-gold text-xl flex-shrink-0">
                📞
              </div>
              <div>
                <h4 className="font-bold text-rm-white mb-1">
                  Teléfono / WhatsApp
                </h4>
                <a
                  href="https://wa.me/50586177441"
                  target="_blank"
                  rel="noreferrer"
                  className="text-rm-gray text-sm hover:text-rm-gold transition-colors"
                >
                  +505 8617 7441
                </a>
              </div>
            </div>

            {/* Horario */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-rm-gold/10 flex items-center justify-center text-rm-gold text-xl flex-shrink-0">
                🕒
              </div>
              <div>
                <h4 className="font-bold text-rm-white mb-1">
                  Horario de Atención
                </h4>
                <p className="text-rm-gray text-sm leading-relaxed">
                  Lunes a Sábado: 9:00 a.m. - 6:00 p.m.
                  <br />
                  Domingos: 10:00 a.m. - 5:00 p.m.
                </p>
              </div>
            </div>

            {/* Botón de WhatsApp */}
            <a
              href="https://wa.me/50586177441"
              target="_blank"
              rel="noreferrer"
              className="btn-primary w-full mt-4 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-black"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chatear por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
