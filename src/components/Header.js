import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Logo from './Logo';
import NavItem from './NavItem';
import { usePlan } from '../context/PlanContext';

// Menú superior
export default function Header() {
  const { avance } = usePlan();
  const { pathname } = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const pendientes = avance.total - avance.completados;

  // En móvil, cierra el menú cada vez que cambia la página
  useEffect(() => {
    setMenuAbierto(false);
  }, [pathname]);

  const links = (
    <>
      <NavItem to="/" end>Inicio</NavItem>
      <NavItem to="/entrenamientos">Entrenamientos</NavItem>
      <NavItem to="/mi-plan">
        Mi plan
        <span
          className="ml-1.5 rounded-full bg-np-accent px-2 py-0.5 text-xs font-bold text-np-bg"
          title="Entrenamientos pendientes"
          data-testid="contador-plan"
        >
          {pendientes}
        </span>
      </NavItem>
      <NavItem to="/progreso">Progreso</NavItem>
    </>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-np-border bg-np-bg/90 backdrop-blur-md">
      <nav className="container-app" aria-label="Navegación principal">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-1 lg:flex">{links}</div>

          <button
            type="button"
            className="btn btn-secondary btn-sm lg:hidden"
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            aria-label="Abrir menú de navegación"
            onClick={() => setMenuAbierto((v) => !v)}
          >
            <span aria-hidden="true" className="text-xl leading-none">☰</span>
          </button>
        </div>

        {menuAbierto && (
          <div id="menu-movil" className="flex flex-col pb-3 lg:hidden">
            {links}
          </div>
        )}
      </nav>
    </header>
  );
}
