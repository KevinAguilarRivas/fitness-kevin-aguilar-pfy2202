import Button from '../components/Button';
import EntrenamientoCard from '../components/EntrenamientoCard';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import { useEntrenamientos } from '../hooks/useEntrenamientos';
import { usePlan } from '../context/PlanContext';
import { calcularTotales } from '../utils/plan';

const PASOS = [
  { icono: '🔎', titulo: 'Elige tu rutina', texto: 'Revisa los ejercicios, las repeticiones y las calorías de cada entrenamiento.' },
  { icono: '📅', titulo: 'Arma tu plan', texto: 'Agenda los entrenamientos en los días de la semana que prefieras.' },
  { icono: '📈', titulo: 'Sigue tu progreso', texto: 'Registra tus sesiones y mira tus minutos y calorías acumuladas.' },
];

export default function Home() {
  const { data, cargando, error, reintentar } = useEntrenamientos();
  const { avance, historial } = usePlan();
  const totales = calcularTotales(historial);

  const stats = [
    { valor: avance.total, texto: 'entrenamientos en tu plan' },
    { valor: `${avance.porcentaje}%`, texto: 'de la semana completada' },
    { valor: totales.minutos, texto: 'minutos entrenados' },
    { valor: totales.calorias, texto: 'calorías quemadas' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-np-hero py-12 sm:py-[4.5rem]" aria-labelledby="hero-titulo">
        <div className="container-app grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <div>
            <p className="mb-3 font-bold uppercase tracking-[0.2em] text-lime-300">Seguimiento de entrenamientos</p>
            <h1 id="hero-titulo" className="mb-4 text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.1]">
              Entrena con un plan{' '}
              <span className="block bg-np-title bg-clip-text text-transparent">y mide tu avance</span>
            </h1>
            <p className="mb-7 max-w-[52ch] text-xl text-emerald-50/90">
              Encuentra rutinas de cardio, fuerza y flexibilidad, organiza tu semana y registra cada sesión.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button to="/entrenamientos" size="lg">Explorar entrenamientos</Button>
              <Button to="/mi-plan" variant="light" size="lg">Ver mi plan</Button>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-4" aria-label="Resumen de tu actividad">
            {stats.map((s) => (
              <li key={s.texto} className="flex flex-col rounded-np border border-white/15 bg-np-bg/45 p-5">
                <strong className="font-display text-2xl text-np-white sm:text-[1.8rem]">{s.valor}</strong>{' '}
                <span className="text-emerald-50/90">{s.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Entrenamientos destacados */}
      <section className="section" aria-labelledby="destacados-titulo">
        <div className="container-app">
          <div className="section-head flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="destacados-titulo">Entrenamientos destacados</h2>
              <p>Rutinas para empezar hoy mismo.</p>
            </div>
            <Button to="/entrenamientos" variant="secondary">Ver todos</Button>
          </div>

          {cargando && <Loader texto="Cargando entrenamientos…" />}
          {!cargando && error && <ErrorMensaje error={error} onReintentar={reintentar} />}
          {!cargando && !error && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {data.slice(0, 3).map((e) => (
                <EntrenamientoCard key={e.id} entrenamiento={e} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="section section-alt" aria-labelledby="pasos-titulo">
        <div className="container-app">
          <div className="section-head">
            <h2 id="pasos-titulo">Cómo funciona</h2>
            <p>Tu semana de entrenamiento en 3 pasos.</p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {PASOS.map((p) => (
              <li key={p.titulo} className="panel">
                <span className="text-4xl" aria-hidden="true">{p.icono}</span>
                <h3 className="mb-1 mt-3 text-lg">{p.titulo}</h3>
                <p className="text-np-muted">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
