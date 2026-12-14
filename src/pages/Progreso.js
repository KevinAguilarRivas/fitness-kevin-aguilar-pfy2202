import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import EstadoVacio from '../components/EstadoVacio';
import BarraProgreso from '../components/BarraProgreso';
import { usePlan } from '../context/PlanContext';
import { calcularTotales, formatoFecha, minutosPorCategoria } from '../utils/plan';

export default function Progreso() {
  const { historial } = usePlan();
  const totales = calcularTotales(historial);

  const stats = [
    { id: 'sesiones', titulo: 'Sesiones', valor: totales.sesiones },
    { id: 'minutos', titulo: 'Minutos', valor: totales.minutos },
    { id: 'calorias', titulo: 'Calorías', valor: `${totales.calorias} kcal` },
  ];

  return (
    <section className="section">
      <div className="container-app max-w-4xl">
        <PageHeader title="Progreso" subtitle="Tus sesiones registradas y lo que has logrado hasta ahora." />

        {historial.length === 0 ? (
          <EstadoVacio icono="📈">
            <p>Aún no registras sesiones.</p>
            <Button to="/mi-plan">Ir a Mi plan</Button>
          </EstadoVacio>
        ) : (
          <>
            <dl className="mb-8 grid gap-4 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.id} className="panel !p-5">
                  <dt className="dato-titulo">{s.titulo}</dt>
                  <dd className="font-display text-2xl font-bold" data-testid={`total-${s.id}`}>{s.valor}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mb-4 text-xl">Minutos por categoría</h2>
            <ul className="panel mb-8 space-y-4">
              {minutosPorCategoria(historial).map(({ categoria, minutos }) => (
                <li key={categoria}>
                  <p className="mb-1.5 flex justify-between font-semibold">
                    <span>{categoria}</span>
                    <span className="text-np-muted">{minutos} min</span>
                  </p>
                  <BarraProgreso porcentaje={Math.round((minutos / totales.minutos) * 100)} etiqueta={`Minutos de ${categoria}`} />
                </li>
              ))}
            </ul>

            <h2 className="mb-4 text-xl">Historial de sesiones</h2>
            <ul className="space-y-3" aria-label="Historial de sesiones">
              {historial.map((s) => (
                <li key={s.codigo} className="panel flex flex-wrap items-center gap-4 !p-4">
                  <span className="text-3xl" aria-hidden="true">{s.icono}</span>
                  <div className="flex-1">
                    <p className="font-semibold">{s.titulo}</p>
                    <p className="text-sm text-np-muted">{s.categoria} · {formatoFecha(s.fecha)}</p>
                  </div>
                  <p className="font-semibold">{s.minutos} min · {s.calorias} kcal</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
