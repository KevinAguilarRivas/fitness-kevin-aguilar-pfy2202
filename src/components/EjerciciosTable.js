// Ejercicios de un entrenamiento con sus series, repeticiones y descanso
export default function EjerciciosTable({ ejercicios }) {
  return (
    <div className="overflow-x-auto rounded-np border border-np-border">
      <table className="w-full min-w-[34rem] text-left">
        <caption className="sr-only">Ejercicios del entrenamiento</caption>
        <thead className="bg-np-surface-alt text-sm uppercase tracking-[0.06em] text-np-cyan">
          <tr>
            <th scope="col" className="px-4 py-3">Ejercicio</th>
            <th scope="col" className="px-4 py-3">Músculo</th>
            <th scope="col" className="px-4 py-3">Series</th>
            <th scope="col" className="px-4 py-3">Repeticiones</th>
            <th scope="col" className="px-4 py-3">Descanso</th>
          </tr>
        </thead>
        <tbody>
          {ejercicios.map((e) => (
            <tr key={e.nombre} className="border-t border-np-border bg-np-surface">
              <th scope="row" className="px-4 py-3 font-semibold">{e.nombre}</th>
              <td className="px-4 py-3 text-np-muted">{e.musculo}</td>
              <td className="px-4 py-3">{e.series}</td>
              <td className="px-4 py-3">{e.repeticiones}</td>
              <td className="px-4 py-3 text-np-muted">{e.descanso > 0 ? `${e.descanso} s` : 'Sin descanso'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
