import { http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// Worker de MSW con los handlers REST y GraphQL (navegador)
export const worker = setupWorker(...handlers);

// Cypress usa el mismo worker para simular errores del backend
if (window.Cypress) {
  window.msw = { worker, http, HttpResponse };
}
