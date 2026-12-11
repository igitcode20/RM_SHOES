import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CarritoProvider } from "./context/CarritoContext";

import Carrito from "./pages/Carrito";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProductoDetalle from "./pages/ProductoDetalle";
import PublicacionesCliente from "./pages/PublicacionesCliente";
import Registro from "./pages/Registro";
import SobreNosotros from "./pages/SobreNosotros";
import ClienteMisPedidos from "./pages/cliente/MisPedidos";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminPedidos from "./pages/admin/Pedidos";
import AdminProductos from "./pages/admin/Productos";
import AdminPublicaciones from "./pages/admin/Publicaciones";
import AdminReportes from "./pages/admin/Reportes";
import AdminUsuarios from "./pages/admin/Usuarios";
import AdminVentas from "./pages/admin/Ventas"; // <-- NUEVA IMPORTACIÓN

import NuevaVenta from "./pages/trabajador/NuevaVenta";
import TrabajadorVentas from "./pages/trabajador/Ventas";

function RutaProtegida({ children, roles }) {
  const { usuario, cargando } = useAuth();
  if (cargando)
    return <div className="text-center py-20 text-muted">Cargando...</div>;
  if (!usuario) return <Navigate to="/login" />;
  if (roles && !roles.includes(usuario.rol)) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/producto/:id" element={<ProductoDetalle />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/sobre-nosotros" element={<SobreNosotros />} />
              <Route path="/publicaciones" element={<PublicacionesCliente />} />
              <Route
                path="/mis-pedidos"
                element={
                  <RutaProtegida roles={["cliente", "admin"]}>
                    <ClienteMisPedidos />
                  </RutaProtegida>
                }
              />

              {/* RUTAS ADMIN */}
              <Route
                path="/admin"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminDashboard />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/productos"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminProductos />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/usuarios"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminUsuarios />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/pedidos"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminPedidos />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/ventas"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminVentas />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/reportes"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminReportes />
                  </RutaProtegida>
                }
              />
              <Route
                path="/admin/publicaciones"
                element={
                  <RutaProtegida roles={["admin"]}>
                    <AdminPublicaciones />
                  </RutaProtegida>
                }
              />

              {/* RUTAS TRABAJADOR */}
              <Route
                path="/trabajador"
                element={
                  <RutaProtegida roles={["trabajador"]}>
                    <TrabajadorVentas />
                  </RutaProtegida>
                }
              />
              <Route
                path="/trabajador/nueva-venta"
                element={
                  <RutaProtegida roles={["trabajador"]}>
                    <NuevaVenta />
                  </RutaProtegida>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </CarritoProvider>
    </AuthProvider>
  );
}
