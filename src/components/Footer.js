import Logo from './Logo';
import NavItem from './NavItem';

const linkFooter = 'text-np-muted transition hover:text-white';

const ENLACES = [
  { to: '/', texto: 'Inicio' },
  { to: '/entrenamientos', texto: 'Entrenamientos' },
  { to: '/mi-plan', texto: 'Mi plan' },
  { to: '/progreso', texto: 'Progreso' },
];

// Pie de página con el menú inferior
export default function Footer() {
  return (
    <footer className="border-t border-np-border bg-np-footer pb-6 pt-12 text-np-muted">
      <div className="container-app">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Logo />
            <p className="mt-3 max-w-[60ch]">
              Seguimiento de entrenamientos: elige una rutina, arma tu plan semanal y registra tu progreso. Proyecto
              académico de Desarrollo Frontend II (PFY2202) — Duoc UC.
            </p>
          </div>

          <nav className="md:col-span-5" aria-label="Menú inferior">
            <h2 className="mb-3 text-[0.95rem] uppercase tracking-[0.1em] text-np-white">Explora</h2>
            <ul className="grid gap-1">
              {ENLACES.map(({ to, texto }) => (
                <li key={to}>
                  <NavItem to={to} end={to === '/'} className={linkFooter} activeClassName="!text-white">{texto}</NavItem>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <hr className="my-6 border-np-border" />
        <p className="text-center text-sm">© {new Date().getFullYear()} NextPixel Fit · Kevin Aguilar</p>
      </div>
    </footer>
  );
}
