import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/Loader';

// Páginas con lazy loading
const Home = lazy(() => import('../pages/Home'));
const Entrenamientos = lazy(() => import('../pages/Entrenamientos'));
const EntrenamientoDetalle = lazy(() => import('../pages/EntrenamientoDetalle'));
const MiPlan = lazy(() => import('../pages/MiPlan'));
const Progreso = lazy(() => import('../pages/Progreso'));
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="entrenamientos">
            <Route index element={<Entrenamientos />} />
            <Route path=":entrenamientoId" element={<EntrenamientoDetalle />} />
          </Route>

          <Route path="mi-plan" element={<MiPlan />} />
          <Route path="progreso" element={<Progreso />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
