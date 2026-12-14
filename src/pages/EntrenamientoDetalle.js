import { useParams } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import AgregarAlPlan from '../components/AgregarAlPlan';
import Button from '../components/Button';
import EjerciciosTable from '../components/EjerciciosTable';
import ErrorMensaje from '../components/ErrorMensaje';
import Loader from '../components/Loader';
import { useEntrenamiento } from '../hooks/useEntrenamientos';
import { DETALLE_ENTRENAMIENTO } from '../graphql/queries';

export default function EntrenamientoDetalle() {
  const { entrenamientoId } = useParams();

  // Datos generales (REST)
  const { data: entrenamiento, cargando, error, reintentar } = useEntrenamiento(entrenamientoId);

  return (
    <section className="section">
      <div className="container-app max-w-5xl">
        <Button to="/entrenamientos" variant="secondary" size="sm" className="mb-5">← Volver a entrenamientos</Button>

        {cargando && <Loader texto="Cargando entrenamiento…" />}
        {!cargando && error && (
          <ErrorMensaje titulo="Entrenamiento no disponible" error={error} onReintentar={reintentar} />
        )}
        {!cargando && !error && (
          <>
            <article className="grid overflow-hidden rounded-np border border-np-border bg-np-surface md:grid-cols-[1fr_1.6fr]">
              <div className="relative grid min-h-[180px] place-items-center bg-[radial-gradient(circle_at_30%_20%,#065f46_0%,#143023_55%,#0a1a13_100%)]">
                <span className="text-8xl drop-shadow-[0_8px_24px_rgba(163,230,53,0.45)]" aria-hidden="true">
                  {entrenamiento.icono}
                </span>
                <span className="badge-accent absolute right-3 top-3">{entrenamiento.categoria}</span>
              </div>
              <div className="p-6 sm:p-8">
                <p className="mb-1 font-semibold text-np-cyan">⏱ {entrenamiento.duracion} min · {entrenamiento.nivel}</p>
                <h1 className="text-2xl sm:text-3xl">{entrenamiento.titulo}</h1>
                <p className="mt-3 text-np-muted">{entrenamiento.descripcion}</p>
                <AgregarAlPlan entrenamiento={entrenamiento} />
              </div>
            </article>
            <DetalleEjercicios id={entrenamientoId} />
          </>
        )}
      </div>
    </section>
  );
}

// Ejercicios, repeticiones y calorías (GraphQL)
function DetalleEjercicios({ id }) {
  const { data, loading, error, refetch } = useQuery(DETALLE_ENTRENAMIENTO, {
    variables: { id },
    notifyOnNetworkStatusChange: true,
  });

  if (loading) return <Loader texto="Cargando ejercicios…" />;
  if (error) {
    return (
      <div className="mt-8">
        <ErrorMensaje titulo="No pudimos cargar los ejercicios" error={error} onReintentar={() => refetch()} />
      </div>
    );
  }

  const detalle = data?.detalleEntrenamiento;
  if (!detalle) return <p className="mt-8 text-np-muted">Este entrenamiento aún no tiene ejercicios.</p>;

  return (
    <>
      <dl className="my-8 grid gap-4 sm:grid-cols-3">
        <div className="panel !p-5">
          <dt className="dato-titulo">Calorías quemadas</dt>
          <dd className="font-display text-2xl font-bold" data-testid="calorias">{detalle.caloriasQuemadas} kcal</dd>
        </div>
        <div className="panel !p-5">
          <dt className="dato-titulo">Equipamiento</dt>
          <dd className="text-np-muted">{detalle.equipamiento.join(', ') || 'Sin equipamiento'}</dd>
        </div>
        <div className="panel !p-5">
          <dt className="dato-titulo">Consejo</dt>
          <dd className="text-np-muted">{detalle.consejo}</dd>
        </div>
      </dl>

      <h2 className="mb-4 text-xl">Ejercicios</h2>
      <EjerciciosTable ejercicios={detalle.ejercicios} />
    </>
  );
}
