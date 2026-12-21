import type { ImageMetadata } from 'astro';
import explorer from '../assets/shots/explorer.png';
import gastos from '../assets/shots/gastos.png';
import iconpack from '../assets/shots/iconpack.png';
import lectio from '../assets/shots/lectio.png';
import vinilo from '../assets/shots/vinilo.png';
import surco from '../assets/shots/surco.png';
import type { GlyphName } from './glyphs';
import releases from './releases.json';

export interface App {
  id: GlyphName;
  name: string;
  summary: string;
  features: string[];
  shot: ImageMetadata;
  alt: string;
  /** Se instala desde el ordenador (ver la sección «Gastos por ADB»). */
  adb?: boolean;
  note?: string;
}

export const apps: App[] = [
  {
    id: 'explorer',
    name: 'Explorer',
    summary: 'Los archivos del móvil, de la tarjeta y de otros equipos de tu red.',
    features: [
      'Papelera y deshacer',
      'ZIP, RAR y 7z sin extraerlos',
      'Servidores SMB, SFTP y FTP',
      'Duplicados, espacio y limpieza',
    ],
    shot: explorer,
    alt: 'Inicio de Explorer: espacio libre en la memoria y accesos a descargas, imágenes y música.',
  },
  {
    id: 'lectio',
    name: 'Lectio',
    summary: 'Lector de EPUB, FB2, PDF y TXT que guarda la biblioteca en el móvil.',
    features: [
      'Tipografía, márgenes y temas a tu gusto',
      'Lectura en voz alta',
      'Subrayados, notas y colecciones',
      'Objetivo diario y estadísticas',
    ],
    shot: lectio,
    alt: 'Biblioteca de Lectio con cinco libros y la tarjeta para continuar leyendo.',
  },
  {
    id: 'gastos',
    name: 'Gastos',
    summary: 'Lo que gastas cada mes, cifrado y sincronizado con tu propio proyecto de Supabase.',
    features: [
      'Detecta los pagos de Google Wallet',
      'Importa el Excel del banco',
      'Gastos fijos y categorías',
      'Widgets y bloqueo con huella',
    ],
    shot: gastos,
    alt: 'Resumen de Gastos: total de diciembre, últimos meses y reparto por categorías.',
    adb: true,
    note: 'Al abrirla pide la URL y la clave publicable de un proyecto de Supabase. Sin eso no funciona.',
  },
  {
    id: 'vinilo',
    name: 'Vinilo',
    summary: 'La música guardada en el móvil, sin cuentas ni Internet.',
    features: [
      'Álbumes, artistas, carpetas y listas',
      'Ecualizador y temporizador',
      'Letras de archivos .lrc o del propio MP3',
      'Widget y controles en la pantalla de bloqueo',
    ],
    shot: vinilo,
    alt: 'Biblioteca de Vinilo con ocho canciones de tres álbumes; suena Calle mojada.',
  },
  {
    id: 'surco',
    name: 'Surco',
    summary: 'Busca música en Spotify, la encuentra en YouTube y la guarda en el móvil.',
    features: [
      'Canciones, discos, listas o todo un artista',
      'Con carátula, datos y letra',
      'M4A, Opus o MP3',
      'Cola que sigue con la app cerrada',
    ],
    shot: surco,
    alt: 'Cola de descargas de Surco: una canción bajando, dos en espera y tres descargadas.',
    note: 'Necesita una cuenta Premium de Spotify y crear en ella una aplicación propia; Surco explica cómo. Solo para móviles de 64 bits (arm64). Descargar de YouTube va contra sus condiciones: úsala solo con música que tengas derecho a copiar.',
  },
  {
    id: 'iconpack',
    name: 'Lacre',
    summary: 'Iconos en negro, blanco y rojo para todas las apps de tu móvil.',
    features: [
      'Un icono para cada app instalada',
      'El de Lux Nothing, si lo tienes',
      'El resto, creados en el móvil',
      'Se aplica desde la propia app',
    ],
    shot: iconpack,
    alt: 'Lacre con los iconos de las apps de MyNothing.',
    note: 'Los iconos se crean en tu móvil y se instalan como una app aparte, así que Android te pedirá permitir que Lacre instale apps.',
  },
];

interface Release {
  file: string;
  version: string;
  bytes: number;
  sha256: string;
  date: string;
}

/** El APK publicado de una app; undefined si ahora no se ofrece. */
export const release = (id: GlyphName) => (releases as Partial<Record<GlyphName, Release>>)[id];

/** Sin ningún APK, la página presenta las apps y no habla de descargar ni de instalar. */
export const hasDownloads = Object.keys(releases).length > 0;

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const megabytes = (bytes: number) =>
  `${(bytes / 1_000_000).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
