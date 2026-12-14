import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import EstadoVacio from '../components/EstadoVacio';
import BarraProgreso from '../components/BarraProgreso';
import PlanItem from '../components/PlanItem';
import { usePlan } from '../context/PlanContext';
import { DIAS } from '../utils/plan';

export default function MiPlan() {
  const { plan, avance, reiniciarSemana } = usePlan();

  // Solo los días que tienen entrenamientos, en orden
  const diasConPlan = DIAS.map((dia) => ({ dia, items: plan.filter((p) => p.dia === dia) })).filter(
    ({ items }) => items.length > 0
  );

  return (
    <section className="section">
      <div className="container-app max-w-4xl">
        <PageHeader title="Mi plan" subtitle="Organiza tu semana y registra cada sesión que completes.">
          {avance.completados > 0 && <Button variant="secondary" onClick={reiniciarSemana}>Comenzar nueva semana</Button>}
        </PageHeader>

        {plan.length === 0 ? (
          <EstadoVacio icono="📅">
            <p>Aún no tienes entrenamientos en tu plan.</p>
            <Button to="/entrenamientos">Explorar entrenamientos</Button>
          </EstadoVacio>
        ) : (
          <>
            <div className="panel mb-8">
              <p className="mb-3 font-semibold" data-testid="avance-plan">
                {avance.completados} de {avance.total} completados ({avance.porcentaje}%)
              </p>
              <BarraProgreso porcentaje={avance.porcentaje} etiqueta="Avance de la semana" />
            </div>

            {diasConPlan.map(({ dia, items }) => (
              <section key={dia} className="mb-6" aria-label={dia}>
                <h2 className="mb-3 text-lg text-np-accent">{dia}</h2>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <PlanItem key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            ))}
            <Button to="/entrenamientos" variant="secondary">Agregar otro entrenamiento</Button>
          </>
        )}
      </div>
    </section>
  );
}
