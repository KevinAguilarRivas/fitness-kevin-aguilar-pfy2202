import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import FiltroPildoras from '../components/FiltroPildoras';
import EntrenamientoCard from '../components/EntrenamientoCard';
import Loader from '../components/Loader';
import ErrorMensaje from '../components/ErrorMensaje';
import EstadoVacio from '../components/EstadoVacio';
import Button from '../components/Button';
import { useEntrenamientos } from '../hooks/useEntrenamientos';

export default function Entrenamientos() {
  const { data, cargando, error, reintentar } = useEntrenamientos();

  // Filtros
  const [categoria, setCategoria] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  const lista = useMemo(() => data ?? [], [data]);
  const categorias = useMemo(() => [...new Set(lista.map((e) => e.categoria))], [lista]);

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return lista.filter(
      (e) =>
        (categoria === 'Todos' || e.categoria === categoria) &&
        (e.titulo.toLowerCase().includes(texto) || e.nivel.toLowerCase().includes(texto))
    );
  }, [lista, categoria, busqueda]);

  const conteo = useMemo(
    () => lista.reduce((acc, e) => ({ ...acc, [e.categoria]: (acc[e.categoria] ?? 0) + 1 }), { total: lista.length }),
    [lista]
  );

  const quitarFiltros = () => {
    setCategoria('Todos');
    setBusqueda('');
  };

  return (
    <section className="section">
      <div className="container-app">
        <PageHeader title="Entrenamientos" subtitle="Elige una rutina para ver sus ejercicios y agregarla a tu plan." />

        {cargando && <Loader texto="Cargando entrenamientos…" />}
        {!cargando && error && <ErrorMensaje error={error} onReintentar={reintentar} />}
        {!cargando && !error && (
          <>
            <FiltroPildoras
              opciones={categorias}
              activa={categoria}
              onChange={setCategoria}
              conteo={conteo}
              busqueda={busqueda}
              onBuscar={setBusqueda}
              etiqueta="Categoría"
              etiquetaBusqueda="Buscar por nombre o nivel"
              placeholder="Ej: yoga, principiante…"
            />

            <p className="mb-4 font-semibold text-np-muted" data-testid="resultado-filtro">
              Mostrando {filtrados.length} de {lista.length} entrenamientos
            </p>

            {filtrados.length === 0 ? (
              <EstadoVacio icono="🧭">
                <p>No hay entrenamientos que coincidan con el filtro.</p>
                <Button variant="secondary" onClick={quitarFiltros}>Quitar filtros</Button>
              </EstadoVacio>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtrados.map((e) => (
                  <EntrenamientoCard key={e.id} entrenamiento={e} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
