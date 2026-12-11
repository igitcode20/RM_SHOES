import { useState } from "react";
import api from "../../api/axios";

export default function AdminReportes() {
  const [loading, setLoading] = useState("");

  const descargar = async (tipo) => {
    setLoading(tipo);
    try {
      const res = await api.get(`/api/reportes/${tipo}`, {
        responseType: "blob",
      });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `reporte-${Date.now()}.${tipo === "excel" ? "xlsx" : "pdf"}`;
      a.click();
    } catch {
      alert("Error");
    } finally {
      setLoading("");
    }
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">
          Exportar
        </p>
        <h1 className="font-serif text-3xl font-bold">Reportes</h1>
      </div>
      <div className="space-y-4">
        <div className="card">
          <h3 className="font-serif text-xl font-bold mb-2">Reporte Excel</h3>
          <p className="text-muted text-sm mb-4">
            Listado completo de ventas en XLSX
          </p>
          <button
            onClick={() => descargar("excel")}
            disabled={loading === "excel"}
            className="btn-primary"
          >
            {loading === "excel" ? "Generando..." : "📊 Descargar Excel"}
          </button>
        </div>
        <div className="card">
          <h3 className="font-serif text-xl font-bold mb-2">Reporte PDF</h3>
          <p className="text-muted text-sm mb-4">
            Resumen ejecutivo listo para imprimir
          </p>
          <button
            onClick={() => descargar("pdf")}
            disabled={loading === "pdf"}
            className="btn-primary"
          >
            {loading === "pdf" ? "Generando..." : "📄 Descargar PDF"}
          </button>
        </div>
      </div>
    </div>
  );
}
