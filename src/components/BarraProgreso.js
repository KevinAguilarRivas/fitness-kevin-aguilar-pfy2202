// Barra de progreso accesible (0 a 100)
export default function BarraProgreso({ porcentaje, etiqueta }) {
  return (
    <div
      className="h-3 overflow-hidden rounded-full bg-np-surface-alt"
      role="progressbar"
      aria-label={etiqueta}
      aria-valuenow={porcentaje}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-full bg-np-primary transition-all" style={{ width: `${porcentaje}%` }} />
    </div>
  );
}
