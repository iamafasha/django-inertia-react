import 'vite/modulepreload-polyfill'; // required for vite entrypoints
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import './index.css'

async function resolvePageComponent(path, pages) {
  const paths = Array.isArray(path) ? path : [path];
  for (const p of paths) {
    const page = pages[p];
    if (page !== undefined) {
      return typeof page === 'function' ? page() : page;
    }
  }
  throw new Error(`Page not found: ${path}`);
}

document.addEventListener('DOMContentLoaded', () => {

  createInertiaApp({
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
      createRoot(el).render(<App {...props} />)
    },
  })
});