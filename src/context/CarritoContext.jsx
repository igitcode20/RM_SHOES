import { createContext, useContext, useEffect, useState } from "react";

const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("carrito")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(items));
  }, [items]);

  const agregar = (producto, talla, cantidad = 1) => {
    setItems((prev) => {
      const existente = prev.find(
        (i) => i.producto._id === producto._id && i.talla === talla,
      );
      if (existente)
        return prev.map((i) =>
          i.producto._id === producto._id && i.talla === talla
            ? { ...i, cantidad: i.cantidad + cantidad }
            : i,
        );
      return [
        ...prev,
        { producto, talla, cantidad, precioUnitario: producto.precio },
      ];
    });
  };

  const quitar = (productoId, talla) =>
    setItems((prev) =>
      prev.filter((i) => !(i.producto._id === productoId && i.talla === talla)),
    );
  const cambiarCantidad = (productoId, talla, cantidad) => {
    if (cantidad < 1) return quitar(productoId, talla);
    setItems((prev) =>
      prev.map((i) =>
        i.producto._id === productoId && i.talla === talla
          ? { ...i, cantidad }
          : i,
      ),
    );
  };
  const limpiar = () => setItems([]);
  const total = items.reduce((s, i) => s + i.precioUnitario * i.cantidad, 0);
  const cantidad = items.reduce((s, i) => s + i.cantidad, 0);

  return (
    <CarritoContext.Provider
      value={{
        items,
        agregar,
        quitar,
        cambiarCantidad,
        limpiar,
        total,
        cantidad,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};

export const useCarrito = () => useContext(CarritoContext);
