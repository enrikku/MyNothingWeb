import { desktopRelease, release, type App } from './apps';
import desktopReleases from './desktop.json';
import type { GlyphName } from './glyphs';
import releases from './releases.json';

export type NewsSystem = 'Android' | 'Windows y Linux';

export interface News {
  system: NewsSystem;
  version: string;
  /** Año, mes y día. */
  date: string;
  /** Lo que cambia en todas. */
  all?: string;
  apps?: Partial<Record<GlyphName, string[]>>;
}

/** De la más nueva a la más antigua. Solo lo que nota quien usa la app. */
export const news: News[] = [
  {
    system: 'Windows y Linux',
    version: '1.0.5',
    date: '2026-12-31',
    apps: {
      lectio: ['Primera versión para ordenador, con una o dos páginas a la vez. Abre la copia de seguridad del móvil.'],
      gastos: ['Primera versión para ordenador, con los mismos datos que en el móvil.'],
    },
  },
  {
    system: 'Windows y Linux',
    version: '1.0.4',
    date: '2026-12-31',
    all: 'Solo cambia el número, para seguir la misma numeración que en Android.',
  },
  {
    system: 'Android',
    version: '1.0.4',
    date: '2026-12-31',
    all: 'Ajustes ya no enseña las demás apps de MyNothing.',
  },
  {
    system: 'Windows y Linux',
    version: '0.3.0',
    date: '2026-12-31',
    apps: {
      pliego: ['Primera versión para ordenador.'],
      vinilo: [
        'Listas que se hacen solas: más escuchadas, añadidas hace poco y olvidadas.',
        'Puede igualar el volumen de las canciones.',
        'Copia de seguridad, que también vale para el móvil.',
      ],
    },
  },
  {
    system: 'Android',
    version: '1.0.3',
    date: '2026-12-31',
    apps: {
      pliego: ['Primera versión.'],
      vinilo: [
        'Listas que se hacen solas: más escuchadas, añadidas hace poco y olvidadas.',
        'Puede igualar el volumen de las canciones.',
        'Copia de seguridad de listas, escuchas y ajustes.',
        'Android Auto.',
      ],
    },
  },
  {
    system: 'Windows y Linux',
    version: '0.2.0',
    date: '2026-12-28',
    apps: { tareas: ['Primera versión.'] },
  },
  {
    system: 'Android',
    version: '1.0.2',
    date: '2026-12-23',
    apps: { huella: ['Cuenta los pasos y los kilómetros de cada día, también con la app cerrada.'] },
  },
  {
    system: 'Windows y Linux',
    version: '0.1.1',
    date: '2026-12-22',
    apps: { explorer: ['Carpetas, programas y demás tipos de archivo se distinguen de un vistazo, con una columna «Tipo».'] },
  },
  {
    system: 'Windows y Linux',
    version: '0.1.0',
    date: '2026-12-22',
    apps: {
      explorer: ['Primera versión para ordenador.'],
      vinilo: ['Primera versión para ordenador.'],
      surco: ['Primera versión para ordenador.'],
    },
  },
  {
    system: 'Android',
    version: '1.0.1',
    date: '2026-12-21',
    apps: { huella: ['Primera versión.'] },
  },
  {
    system: 'Android',
    version: '1.0.0',
    date: '2026-12-21',
    apps: {
      explorer: ['Primera versión estable.'],
      lectio: ['Primera versión estable.'],
      gastos: ['Primera versión estable.'],
      vinilo: ['Primera versión estable.'],
      surco: ['Primera versión estable.'],
      criba: ['Primera versión estable.'],
      iconpack: ['Primera versión estable. Antes se llamaba Rojo Nothing.'],
    },
  },
];

// Que no se publique una versión sin decir qué cambia.
function check(system: NewsSystem, published: Record<string, { version: string }>) {
  for (const { version } of Object.values(published)) {
    if (!news.some((item) => item.system === system && item.version === version)) throw new Error(`Faltan las novedades de la ${version} para ${system}: añádelas a src/data/news.ts`);
  }
}
check('Android', releases);
check('Windows y Linux', desktopReleases);

/** Lo que ha cambiado en una app. */
export function newsOf({ id }: App) {
  const systems: Partial<Record<NewsSystem, string>> = { Android: release(id)?.version, 'Windows y Linux': desktopRelease(id)?.version };
  // Lo de «todas», solo desde que existe la app en ese sistema.
  const first = (system: NewsSystem) => news.findLastIndex((item) => item.system === system && item.apps?.[id]);
  const items = news
    .map(({ all, apps, ...item }, i) => ({ ...item, notes: [...(apps?.[id] ?? []), ...(all && i <= first(item.system) ? [all] : [])] }))
    .filter(({ notes }) => notes.length > 0);
  // La versión que se descarga puede no traer nada nuevo para esta app: se dice, para que no parezca un olvido.
  const same = Object.entries(systems)
    .filter(([system, version]) => version && !items.some((item) => item.system === system && item.version === version))
    .map(([system, version]) => `La ${version} para ${system} no trae cambios en esta app.`);
  return { items, same };
}

export const day = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
