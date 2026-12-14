import { Link } from 'react-router-dom';

// Tarjeta de entrenamiento: título, duración y categoría
export default function EntrenamientoCard({ entrenamiento }) {
  const { id, titulo, categoria, duracion, nivel, icono, descripcion } = entrenamiento;

  return (
    <article className="product-card" data-testid="entrenamiento-card">
      <div className="relative grid h-36 place-items-center bg-[radial-gradient(circle_at_30%_20%,#065f46_0%,#143023_55%,#0a1a13_100%)]">
        <span className="text-6xl drop-shadow-[0_8px_24px_rgba(163,230,53,0.45)]" aria-hidden="true">{icono}</span>
        <span className="badge-accent absolute right-3 top-3">{categoria}</span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-[0.95rem] font-semibold text-np-cyan">⏱ {duracion} min · {nivel}</p>
        <h3 className="mb-2 text-lg leading-snug">{titulo}</h3>
        <p className="flex-1 text-np-muted">{descripcion}</p>
        <Link
          to={`/entrenamientos/${id}`}
          className="btn btn-secondary btn-sm mt-4 w-full"
          aria-label={`Ver detalle de ${titulo}`}
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
