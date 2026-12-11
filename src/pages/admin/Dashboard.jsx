import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
} from "chart.js";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import api from "../../api/axios";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    ingresosMes: 0,
    pedidosMes: 0,
    clientesRegistrados: 0,
    topProductos: [],
  });

  useEffect(() => {
    api
      .get("/api/reportes/dashboard")
      .then(({ data }) => setStats(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
          Panel
        </p>
        <h1 className="font-serif text-3xl md:text-4xl font-bold">Dashboard</h1>
        <p className="text-muted mt-2">Resumen de tu tienda en tiempo real</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {[
          {
            label: "Ventas del mes",
            value: `C$ ${stats.ingresosMes?.toLocaleString() || 0}`,
            icon: "💰",
          },
          { label: "Pedidos", value: stats.pedidosMes || 0, icon: "📦" },
          {
            label: "Clientes",
            value: stats.clientesRegistrados || 0,
            icon: "👥",
          },
        ].map((s, i) => (
          <div key={i} className="card">
            <div className="flex justify-between items-start mb-6">
              <p className="text-xs uppercase tracking-widest text-muted">
                {s.label}
              </p>
              <span className="text-xl">{s.icon}</span>
            </div>
            <p className="text-3xl font-serif font-bold text-primary">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {stats.topProductos?.length > 0 && (
        <div className="card mb-10">
          <h3 className="font-serif text-xl font-bold mb-6">Top vendidos</h3>
          <div className="h-64">
            <Bar
              data={{
                labels: stats.topProductos.map((p) => p.nombre),
                datasets: [
                  {
                    data: stats.topProductos.map((p) => p.cantidad),
                    backgroundColor: "#D4AF37",
                    borderRadius: 6,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: {
                    grid: { display: false },
                    ticks: { color: "#8a8a8a", font: { size: 11 } },
                  },
                  y: {
                    grid: { color: "#262626" },
                    ticks: { color: "#8a8a8a", font: { size: 11 } },
                  },
                },
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
