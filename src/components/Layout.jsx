import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

const IconHome = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
    />
  </svg>
);
const IconCart = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
    />
  </svg>
);
const IconUser = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
    />
  </svg>
);
const IconCamera = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z"
    />
  </svg>
);
const IconInfo = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
    />
  </svg>
);
const IconGrid = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
  </svg>
);
const IconLogout = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75"
    />
  </svg>
);
const IconSales = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);
const IconMenu = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);
const IconStore = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.519 2.03a3.004 3.004 0 01-.62 4.72M4.5 18.75h15"
    />
  </svg>
);

export default function Layout() {
  const { usuario, logout } = useAuth();
  const { cantidad } = useCarrito();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    setMenuAbierto(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAbierto(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Definimos los links base según el rol
  const linksAdmin = [
    { to: "/admin", icon: <IconGrid />, label: "Dashboard" },
    { to: "/admin/productos", icon: "📦", label: "Productos" },
    { to: "/admin/usuarios", icon: <IconUser />, label: "Usuarios" },
    { to: "/admin/pedidos", icon: <IconCart />, label: "Pedidos" },
    { to: "/admin/ventas", icon: <IconSales />, label: "Ventas" },
    { to: "/admin/reportes", icon: "📊", label: "Reportes" },
    {
      to: "/admin/publicaciones",
      icon: <IconCamera />,
      label: "Publicaciones",
    },
  ];

  const linksTrabajador = [
    { to: "/trabajador", icon: <IconSales />, label: "Mis Ventas" },
    { to: "/trabajador/nueva-venta", icon: "🛒", label: "Vender" },
  ];

  const linksCliente = [
    { to: "/", icon: <IconHome />, label: "Inicio" },
    { to: "/publicaciones", icon: <IconCamera />, label: "Galería" },
    { to: "/carrito", icon: <IconCart />, label: "Carrito", badge: cantidad },
    { to: "/sobre-nosotros", icon: <IconInfo />, label: "Info" },
    {
      to: usuario ? "/mis-pedidos" : "/login",
      icon: <IconUser />,
      label: "Perfil",
    },
  ];

  let links =
    usuario?.rol === "admin"
      ? linksAdmin
      : usuario?.rol === "trabajador"
        ? linksTrabajador
        : linksCliente;

  // SI ES ADMIN O TRABAJADOR, LE AGREGAMOS EL BOTÓN PARA IR A LA TIENDA (CATÁLOGO)
  if (usuario?.rol === "admin" || usuario?.rol === "trabajador") {
    links = [
      { to: "/", icon: <IconStore />, label: "Ir a la Tienda" },
      ...links,
    ];
  }

  return (
    <div className="min-h-screen flex bg-rm-bg relative">
      {/* SIDEBAR DESKTOP */}
      <aside className="hidden lg:flex flex-col w-64 bg-rm-card border-r border-rm-border p-6 fixed top-0 left-0 bottom-0 z-40">
        <NavLink to="/" className="mb-10 flex items-center gap-3 px-2">
          <img
            src="/logo.png"
            alt="RM"
            className="h-12 w-12 object-contain"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <span className="font-serif text-xl font-bold text-white tracking-wide">
            RM Shoes
          </span>
        </NavLink>

        <nav className="flex-1 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? "bg-rm-gold text-black shadow-lg shadow-rm-gold/20" : "text-rm-gray hover:text-rm-white hover:bg-rm-panel"}`
              }
            >
              {l.icon}
              <span>{l.label}</span>
              {l.badge > 0 && (
                <span className="ml-auto bg-black text-rm-gold text-xs font-bold px-2 py-0.5 rounded-full">
                  {l.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {usuario && (
          <div className="border-t border-rm-border pt-5 mt-4">
            <div className="flex items-center gap-3 mb-4 px-2">
              <div className="w-10 h-10 rounded-full bg-rm-panel border border-rm-border flex items-center justify-center text-rm-gold font-bold">
                {usuario.nombre.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">
                  {usuario.nombre}
                </p>
                <p className="text-xs text-rm-gray capitalize">{usuario.rol}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 w-full px-4 py-3 text-sm font-medium text-rm-gray hover:text-rm-danger hover:bg-rm-danger/10 rounded-xl transition-all"
            >
              <IconLogout />
              Cerrar Sesión
            </button>
          </div>
        )}
      </aside>

      {/* HEADER MÓVIL Y MENÚ FLOTANTE */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-rm-bg/90 backdrop-blur-md border-b border-rm-border z-50 flex items-center justify-between px-4 py-3">
        <NavLink to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="RM" className="h-8 w-8 object-contain" />
          <span className="font-serif text-lg font-bold text-white">
            RM Shoes
          </span>
        </NavLink>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="text-white p-2 rounded-lg hover:bg-rm-panel transition-colors"
          >
            <IconMenu />
          </button>

          {/* MENÚ DESPLEGABLE FLOTANTE */}
          {menuAbierto && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-rm-card/95 backdrop-blur-xl border border-rm-border rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2 space-y-1">
                {links.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    onClick={() => setMenuAbierto(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? "bg-rm-gold text-black" : "text-rm-gray hover:bg-rm-panel hover:text-white"}`
                    }
                  >
                    {l.icon}
                    <span>{l.label}</span>
                  </NavLink>
                ))}
              </div>

              {usuario && (
                <div className="border-t border-rm-border p-2">
                  <div className="flex items-center gap-3 px-3 py-2 mb-1">
                    <div className="w-8 h-8 rounded-full bg-rm-panel border border-rm-border flex items-center justify-center text-rm-gold text-xs font-bold">
                      {usuario.nombre.charAt(0).toUpperCase()}
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold text-white truncate">
                        {usuario.nombre}
                      </p>
                      <p className="text-[10px] text-rm-gray capitalize">
                        {usuario.rol}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-rm-danger hover:bg-rm-danger/10 transition-colors"
                  >
                    <IconLogout />
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 lg:ml-64 min-h-screen pb-24 lg:pb-12 pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <Outlet />
        </div>
      </main>

      {/* BOTTOM NAV MÓVIL */}
      <nav className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 bg-rm-card/95 backdrop-blur-xl border border-rm-border rounded-full px-4 py-2 flex gap-1 shadow-2xl z-50 max-w-[95vw] overflow-x-auto">
        {links.slice(0, 5).map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `relative flex items-center justify-center w-12 h-12 rounded-full transition-all flex-shrink-0 ${isActive ? "bg-rm-gold text-black" : "text-rm-gray hover:bg-rm-panel"}`
            }
          >
            {l.icon}
            {l.badge > 0 && (
              <span className="absolute top-0 right-0 bg-rm-danger text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {l.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
