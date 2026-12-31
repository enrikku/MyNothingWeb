import type { ImageMetadata } from 'astro';
import type { GlyphName } from './glyphs';
import desktopReleases from './desktop.json';
import releases from './releases.json';

interface Shot {
  image: ImageMetadata;
  caption: string;
  alt: string;
}

export interface App {
  id: GlyphName;
  /** Dirección de su página. */
  slug: string;
  name: string;
  summary: string;
  features: { title: string; text: string }[];
  /** Las del móvil; vacío si no hay versión de Android. */
  shots: Shot[];
  /** Lo que hay que tener o saber antes de descargarla. */
  needs?: string;
  /** Se instala desde el ordenador. */
  adb?: boolean;
  /** Lo que cambia en la versión para Windows y Linux, si la hay. */
  desktop?: { summary: string; needs?: string; linux?: string; shots: Shot[] };
}

const images = import.meta.glob<ImageMetadata>('../assets/shots/*.png', { eager: true, import: 'default' });

function shot(name: string): ImageMetadata {
  const image = images[`../assets/shots/${name}.png`];
  if (!image) throw new Error(`Falta la captura ${name}.png`);
  return image;
}

export const apps: App[] = [
  {
    id: 'explorer',
    slug: 'explorer',
    name: 'Explorer',
    summary: 'Tus archivos, los de la tarjeta y los de otros equipos de tu red.',
    features: [
      { title: 'Organizar sin miedo', text: 'Copia, mueve y renombra con papelera y deshacer. Hay panel doble para trabajar con dos carpetas a la vez.' },
      { title: 'Comprimidos', text: 'Entra en los ZIP, RAR y 7z como si fueran carpetas, sin extraerlos.' },
      { title: 'Red', text: 'Conecta con servidores SMB, SFTP y FTP, o abre un servidor web para pasar archivos desde un navegador.' },
      { title: 'Espacio', text: 'Mira qué ocupa más, encuentra duplicados y limpia restos, carpetas vacías y descargas antiguas.' },
      { title: 'Visores', text: 'Imágenes, vídeo, audio, PDF y texto, sin salir de la app.' },
    ],
    shots: [
      { image: shot('explorer'), caption: 'Inicio', alt: 'Inicio de Explorer: espacio libre en la memoria y accesos a descargas, imágenes y música.' },
      { image: shot('explorer-carpeta'), caption: 'Una carpeta', alt: 'Carpeta de descargas con una subcarpeta, un ZIP y un texto.' },
      { image: shot('explorer-fotos'), caption: 'En cuadrícula', alt: 'Carpeta Viaje en cuadrícula, con cuatro fotos.' },
      { image: shot('explorer-conexion'), caption: 'Conexión de red', alt: 'Formulario de conexión nueva por SMB, SFTP o FTP.' },
    ],
    desktop: {
      summary: 'Con pestañas, dos paneles y teclado. Usa la papelera del sistema y hace lo mismo que en el móvil, salvo ver los detalles de los APK.',
      needs: 'Las copias automáticas solo se hacen con la app abierta.',
      linux: 'Para ver vídeos y oír música hace falta VLC.',
      shots: [
        { image: shot('explorer-pc'), caption: 'Una carpeta', alt: 'Explorer en el ordenador: carpetas, unidades y etiquetas a la izquierda, y los archivos de la carpeta personal.' },
        { image: shot('explorer-pc-cuadricula'), caption: 'En cuadrícula', alt: 'Una carpeta en cuadrícula: otra carpeta, una imagen, un comprimido, un PDF, un programa y más, cada uno con su icono.' },
      ],
    },
  },
  {
    id: 'lectio',
    slug: 'lectio',
    name: 'Lectio',
    summary: 'Lector de EPUB, FB2, PDF y TXT, con toda tu biblioteca y sin Internet.',
    features: [
      { title: 'Tu biblioteca', text: 'Elige una carpeta y Lectio la mantiene al día. Ordena por autor, serie o colecciones propias.' },
      { title: 'Lectura a tu gusto', text: 'Cambia tipografía, márgenes, temas, brillo y la forma de pasar página.' },
      { title: 'En voz alta', text: 'Escucha el libro cuando no puedas leer.' },
      { title: 'Subrayados y notas', text: 'Marca lo que te interese y vuelve a ello después.' },
      { title: 'Constancia', text: 'Objetivo diario, días seguidos y estadísticas de lectura. Sin cuentas ni conexión.' },
    ],
    shots: [
      { image: shot('lectio'), caption: 'Biblioteca', alt: 'Biblioteca de Lectio con cinco libros y la tarjeta para continuar leyendo.' },
      { image: shot('lectio-lectura'), caption: 'Leyendo', alt: 'Primera página de Don Quijote de la Mancha, con las páginas que quedan del capítulo.' },
    ],
    desktop: {
      summary: 'Tu biblioteca en grande, con una o dos páginas a la vez. Lee los mismos formatos y abre la copia de seguridad del móvil, con tus notas y por dónde ibas.',
      needs: 'En los PDF no se puede subrayar ni buscar, y no sirve para cómics ni otros EPUB de maquetación fija. En Linux, leer en voz alta necesita Speech Dispatcher (spd-say).',
      shots: [
        { image: shot('lectio-pc'), caption: 'Biblioteca', alt: 'Lectio en el ordenador: ocho libros con sus portadas, dos de ellos empezados.' },
        { image: shot('lectio-pc-leer'), caption: 'Leyendo', alt: 'Un libro abierto a dos páginas y, abajo, el capítulo y la posición.' },
        { image: shot('lectio-pc-notas'), caption: 'Notas', alt: 'Una frase subrayada en verde y, a la derecha, el marcador y la nota de esa frase.' },
        { image: shot('lectio-pc-estadisticas'), caption: 'Estadísticas', alt: 'Minutos leídos hoy, seis días seguidos y una gráfica de puntos de la semana.' },
      ],
    },
  },
  {
    id: 'gastos',
    slug: 'gastos',
    name: 'Gastos',
    summary: 'Lo que gastas cada mes, cifrado y sincronizado con tu propio proyecto de Supabase.',
    features: [
      { title: 'Apuntar rápido', text: 'Importe, concepto y categoría. Recuerda los conceptos que repites y detecta los pagos de Google Wallet.' },
      { title: 'Gastos fijos', text: 'Suscripciones, alquiler y facturas se apuntan solos cuando pasa el día del cobro.' },
      { title: 'El banco', text: 'Importa el Excel del banco, clasifica los movimientos con reglas y mira resúmenes, evolución y calendario.' },
      { title: 'Cifrado', text: 'Los datos se cifran en tu dispositivo con tu contraseña. Supabase solo guarda textos ilegibles.' },
      { title: 'Sin conexión', text: 'Funciona sin Internet y sincroniza después. Tiene widgets y bloqueo con huella.' },
    ],
    shots: [
      { image: shot('gastos'), caption: 'Resumen', alt: 'Resumen de Gastos: total de diciembre, últimos meses y reparto por categorías.' },
      { image: shot('gastos-mes'), caption: 'El mes', alt: 'Gastos de diciembre: 95,70 euros en tres gastos y acceso a los fijos.' },
      { image: shot('gastos-banco'), caption: 'Movimientos del banco', alt: 'Movimientos del banco agrupados por categoría.' },
      { image: shot('gastos-banco-resumen'), caption: 'Resumen del banco', alt: 'Resumen del banco en noviembre, con ingresos, ahorro, saldo y categorías.' },
      { image: shot('gastos-calendario'), caption: 'Calendario', alt: 'Calendario de noviembre: el punto de cada día crece con el gasto.' },
    ],
    needs: 'Necesita un proyecto de Supabase tuyo, que es gratuito, y, en Android, un ordenador para instalarla.',
    adb: true,
    desktop: {
      summary: 'Los mismos gastos que en el móvil: entra con tu cuenta y lo que apuntes en un sitio aparece en el otro. El Excel del banco se importa sin sacarlo del ordenador.',
      needs: 'En el ordenador no hay avisos de Google Wallet, widgets ni bloqueo con huella.',
      shots: [
        { image: shot('gastos-pc'), caption: 'El mes', alt: 'Gastos en el ordenador: 287,08 euros en noviembre y los gastos de cada día.' },
        { image: shot('gastos-pc-resumen'), caption: 'Resumen', alt: 'Gasto de los últimos seis meses en columnas de puntos, y el reparto por categorías.' },
        { image: shot('gastos-pc-banco'), caption: 'Movimientos del banco', alt: 'Movimientos del banco agrupados por categoría, con la regla que los ha clasificado.' },
        { image: shot('gastos-pc-banco-resumen'), caption: 'Resumen del banco', alt: 'Ingresos, ahorro y saldo del mes y, a la derecha, el detalle de Supermercado.' },
        { image: shot('gastos-pc-calendario'), caption: 'Calendario', alt: 'Calendario de noviembre: el punto de cada día crece con el gasto.' },
      ],
    },
  },
  {
    id: 'vinilo',
    slug: 'vinilo',
    name: 'Vinilo',
    summary: 'Tu propia música, sin cuentas ni Internet.',
    features: [
      { title: 'Biblioteca', text: 'Canciones, álbumes, artistas, carpetas y listas, al día con tus archivos.' },
      { title: 'Listas que se hacen solas', text: 'Las más escuchadas, las añadidas hace poco y las que llevan dos meses sin sonar.' },
      { title: 'Letras', text: 'De archivos .lrc o del propio MP3. Con tiempos, siguen la canción y puedes saltar a una línea.' },
      { title: 'Sonido', text: 'Ecualizador, refuerzo de graves y paso de una canción a otra sin cortes. Si quieres, iguala el volumen de todas las canciones.' },
      { title: 'Temporizador', text: 'Para la música después de un rato o al acabar la canción.' },
      { title: 'A mano', text: 'Widget y controles en la notificación y la pantalla de bloqueo.' },
      { title: 'En el coche', text: 'Tus listas, álbumes y artistas en Android Auto. Como no viene de Google Play, antes hay que permitir los orígenes desconocidos en sus ajustes de desarrollador.' },
      { title: 'Copia de seguridad', text: 'Guarda en un archivo tus listas, escuchas y ajustes, y recupéralos en otro dispositivo. La música no va incluida.' },
    ],
    shots: [
      { image: shot('vinilo'), caption: 'Biblioteca', alt: 'Biblioteca de Vinilo con ocho canciones de tres álbumes; suena Calle mojada.' },
      { image: shot('vinilo-reproduciendo'), caption: 'Reproduciendo', alt: 'Calle mojada sonando, con su carátula y los controles.' },
      { image: shot('vinilo-letra'), caption: 'Letra', alt: 'Letra de Calle mojada, con la línea que suena resaltada.' },
      { image: shot('vinilo-albumes'), caption: 'Álbumes', alt: 'Tres álbumes en cuadrícula.' },
      { image: shot('vinilo-ecualizador'), caption: 'Ecualizador', alt: 'Ecualizador con cinco bandas y refuerzo de graves.' },
    ],
    desktop: {
      summary: 'La música del ordenador, con listas, cola, letras, ecualizador de diez bandas y temporizador. También tiene las listas que se hacen solas, puede igualar el volumen y abre la copia de seguridad del móvil.',
      needs: 'Entre canción y canción puede haber un corte muy breve.',
      linux: 'Hace falta VLC para reproducir.',
      shots: [
        { image: shot('vinilo-pc'), caption: 'Canciones', alt: 'Vinilo en el ordenador: siete canciones y, abajo, los controles de la que suena.' },
        { image: shot('vinilo-pc-letra'), caption: 'Letra', alt: 'Carátula y letra de Marea baja, con la línea que suena resaltada.' },
        { image: shot('vinilo-pc-artista'), caption: 'Un artista', alt: 'Página de Lucía Ferrer, con dos álbumes y sus canciones.' },
        { image: shot('vinilo-pc-mas-escuchadas'), caption: 'Más escuchadas', alt: 'La lista de las canciones más escuchadas, que se hace sola.' },
        { image: shot('vinilo-pc-ecualizador'), caption: 'Ecualizador', alt: 'Ecualizador de diez bandas con el ajuste Rock.' },
      ],
    },
  },
  {
    id: 'surco',
    slug: 'surco',
    name: 'Surco',
    summary: 'Busca música en Spotify, la encuentra en YouTube y la guarda en tus archivos.',
    features: [
      { title: 'Buscar', text: 'Canciones, discos, artistas y listas. También abre enlaces de Spotify, pegados o compartidos.' },
      { title: 'De una vez', text: 'Descarga una lista o toda la música de un artista, sin repetir canciones.' },
      { title: 'Archivos completos', text: 'Con carátula, título, artista, álbum y letra. Vinilo los encuentra solo.' },
      { title: 'Formatos', text: 'M4A y Opus conservan el audio original. MP3, para aparatos antiguos.' },
      { title: 'En segundo plano', text: 'La cola sigue con la app cerrada y se puede pausar.' },
    ],
    shots: [
      { image: shot('surco'), caption: 'Descargas', alt: 'Cola de descargas de Surco: una canción bajando, dos en espera y tres descargadas.' },
      { image: shot('surco-buscar'), caption: 'Buscar', alt: 'Búsqueda de canciones, con un botón para descargar cada una.' },
      { image: shot('surco-artista'), caption: 'Un artista', alt: 'Discos y sencillos de un artista, y la opción de descargar toda su música.' },
      { image: shot('surco-ajustes'), caption: 'Ajustes', alt: 'Ajustes de Surco: formato, solo con Wi-Fi y letras.' },
    ],
    desktop: {
      summary: 'Lo mismo que en el móvil, con los archivos en la carpeta que elijas.',
      needs: 'Usa yt-dlp y FFmpeg: si no los tienes, se ofrece a descargarlos.',
      shots: [
        { image: shot('surco-pc'), caption: 'Descargas', alt: 'Surco en el ordenador: dos canciones bajando, una con problemas, una en espera y una descargada.' },
        { image: shot('surco-pc-buscar'), caption: 'Buscar', alt: 'Búsqueda de canciones, con el estado de cada descarga.' },
      ],
    },
    needs: 'Necesita una cuenta Premium de Spotify y, en Android, un móvil de 64 bits (arm64). Descargar de YouTube va contra sus condiciones: úsala solo con música que tengas derecho a copiar.',
  },
  {
    id: 'criba',
    slug: 'criba',
    name: 'Criba',
    summary: 'Limpia la galería: pasa tus fotos de una en una y decide cuáles se quedan.',
    features: [
      { title: 'A un lado o al otro', text: 'Desliza a la izquierda para descartar y a la derecha para conservar. También hay botones, y puedes deshacer.' },
      { title: 'Mes a mes', text: 'Mira cuánto ocupa cada mes y cuánto te queda por revisar. Al volver, sigues por donde ibas.' },
      { title: 'Fotos parecidas', text: 'Junta las ráfagas y las fotos repetidas, y propone quedarte con la más nítida.' },
      { title: 'Al azar', text: 'Veinte fotos o vídeos de cualquier fecha, para un rato suelto.' },
      { title: 'Nada se borra sin querer', text: 'Repasas lo descartado antes de mandarlo a la papelera de Android, que lo guarda 30 días. Todo ocurre en el móvil, sin Internet.' },
    ],
    shots: [
      { image: shot('criba'), caption: 'Por meses', alt: 'Inicio de Criba: espacio recuperado, modos Al azar y Parecidas, y los meses con lo que ocupa cada uno.' },
      { image: shot('criba-revisar'), caption: 'Revisar', alt: 'Una foto deslizándose a la izquierda, con la etiqueta Descartar.' },
      { image: shot('criba-parecidas'), caption: 'Parecidas', alt: 'Fotos casi iguales agrupadas, con la más nítida marcada para conservar.' },
      { image: shot('criba-descartadas'), caption: 'Descartadas', alt: 'Las fotos descartadas en cuadrícula y el botón para mandarlas a la papelera.' },
    ],
  },
  {
    id: 'huella',
    slug: 'huella',
    name: 'Huella',
    summary: 'Graba tus rutas a pie, corriendo, en bici o por el monte y cuenta los pasos de cada día, sin mapas ni Internet.',
    features: [
      { title: 'Cuatro actividades', text: 'Andar, correr, bici y monte. Ves el tiempo, la distancia, el ritmo o la velocidad y el desnivel mientras grabas.' },
      { title: 'El recorrido, en puntos', text: 'Dibuja el trazado de la ruta sin mapa, así que funciona sin cobertura y no gasta datos.' },
      { title: 'Pasos de cada día', text: 'Si lo activas, cuenta siempre los pasos y calcula los kilómetros, también con la app cerrada. Todo queda en el móvil, con un registro por días.' },
      { title: 'Pausa automática', text: 'El tiempo se para cuando te paras, como en un semáforo. Graba con la pantalla apagada y, si Android cierra la app, la ruta sigue ahí.' },
      { title: 'Estadísticas', text: 'Kilómetros por semana, mes o año, por actividad, y tus récords. Cada ruta tiene su perfil de altitud y sus parciales por kilómetro.' },
      { title: 'GPX y widget', text: 'Exporta tus rutas en GPX e importa las de otras apps. Desde la pantalla de inicio, los kilómetros de la semana y un botón para empezar.' },
    ],
    shots: [
      { image: shot('huella'), caption: 'Tus rutas', alt: 'Inicio de Huella: kilómetros de la semana, las cuatro actividades, el botón Empezar y las rutas por meses.' },
      { image: shot('huella-grabar'), caption: 'Grabando', alt: 'Una carrera en marcha: tiempo, distancia, ritmo y el recorrido dibujado en puntos.' },
      { image: shot('huella-ruta'), caption: 'Una ruta', alt: 'Una ruta de monte con su trazado, sus cifras y el perfil de altitud.' },
      { image: shot('huella-estadisticas'), caption: 'Estadísticas', alt: 'Kilómetros por semana en barras de puntos y los récords.' },
    ],
    needs: 'Usa el GPS del móvil: pide la ubicación precisa mientras usas la app y, para los avisos, las notificaciones. Los pasos son opcionales: piden el permiso de actividad física y un móvil con contador de pasos.',
  },
  {
    id: 'pliego',
    slug: 'pliego',
    name: 'Pliego',
    summary: 'Notas y listas en archivos de texto, en la carpeta que elijas. Sin cuentas ni Internet.',
    features: [
      { title: 'Tus notas son archivos', text: 'Cada una es un archivo Markdown (.md). Puedes abrirlas en el ordenador, copiarlas donde quieras y siguen ahí si quitas la app.' },
      { title: 'Listas', text: 'Marca las casillas sin entrar a editar. En la lista de notas ves cuántas llevas.' },
      { title: 'Escribir sin pensar en guardar', text: 'Se guarda solo. Hay botones para casillas, puntos y encabezados, y al pulsar Intro la lista sigue.' },
      { title: 'No pisa nada', text: 'Si otra app cambia una nota mientras la editas, se guardan las dos versiones.' },
      { title: 'A mano', text: 'Busca en el título y el texto, guarda lo que compartas desde otras apps y ten las últimas notas en un widget.' },
    ],
    shots: [
      { image: shot('pliego'), caption: 'Tus notas', alt: 'Lista de notas de Pliego: Compra, Viaje a Lisboa y otras, con el principio de cada una y las casillas marcadas.' },
      { image: shot('pliego-lista'), caption: 'Una lista', alt: 'La nota Compra, con dos de sus seis casillas marcadas.' },
      { image: shot('pliego-nota'), caption: 'Una nota', alt: 'La nota Viaje a Lisboa, con encabezados, una lista y una cita.' },
      { image: shot('pliego-editar'), caption: 'Escribiendo', alt: 'La misma nota mientras se edita, con los botones de casilla, punto y encabezado.' },
    ],
    desktop: {
      summary: 'La lista y la nota, a la vez. Si sincronizas la carpeta con el móvil, tienes las mismas notas en los dos.',
      needs: 'Pliego no sincroniza nada: de eso se encarga la app que uses para esa carpeta. En el ordenador no hay widget, y borrar una nota es definitivo.',
      shots: [
        { image: shot('pliego-pc'), caption: 'Una nota', alt: 'Pliego en el ordenador: la lista de notas a la izquierda y, a la derecha, la nota Lisboa con casillas, listas y una cita.' },
        { image: shot('pliego-pc-versiones'), caption: 'Dos versiones', alt: 'Aviso de que otra app había cambiado la nota Compra, y las dos versiones guardadas en la lista.' },
      ],
    },
  },
  {
    id: 'iconpack',
    slug: 'lacre',
    name: 'Lacre',
    summary: 'Iconos en negro, blanco y rojo para todas las apps de tu móvil.',
    features: [
      { title: 'Un icono para cada app', text: 'Usa el de Lux Nothing, si lo tienes instalado. El resto los dibuja a partir del icono original.' },
      { title: 'Hechos en tu móvil', text: 'Crea, firma e instala un paquete solo con tus apps. No hace falta el ordenador.' },
      { title: 'Al día', text: 'Avisa cuando instalas apps que todavía no tienen icono.' },
      { title: 'Fáciles de aplicar', text: 'Los aplica en Nova, Niagara, Smart, Apex y otros launchers. En los demás, te explica los pasos.' },
    ],
    shots: [
      { image: shot('iconpack'), caption: 'Tus iconos', alt: 'Lacre con los iconos de las apps de MyNothing.' },
      { image: shot('iconpack-crear'), caption: 'Primera vez', alt: 'Pantalla inicial de Lacre, con el botón para crear los iconos.' },
    ],
    needs: 'Los iconos se instalan como una app aparte, así que Android te pedirá permitir que Lacre instale apps. Hace falta un launcher que admita paquetes de iconos.',
  },
  {
    id: 'tareas',
    slug: 'tareas',
    name: 'Tareas',
    summary: 'Qué gasta de verdad cada programa del ordenador, y cómo pararlo.',
    features: [
      { title: 'Cada programa, con lo suyo', text: 'Teams, Outlook y otros se reparten en muchos procesos de WebView2. Tareas los suma al programa que los abre, para que veas lo que gasta de verdad.' },
      { title: 'Finalizar', text: 'Cierra un programa con todos sus procesos. El botón dice cuántos son y, si alguno es del sistema, avisa antes.' },
      { title: 'Rendimiento', text: 'Procesador, memoria, discos y red en gráficas de puntos, y el uso de cada núcleo. En Windows, también la tarjeta gráfica.' },
      { title: 'Inicio y servicios', text: 'Elige qué se abre al iniciar sesión, y arranca, detén o reinicia servicios.' },
      { title: 'A mano', text: 'Puede quedarse junto al reloj, con el uso del procesador en el icono, o siempre visible sobre las demás ventanas.' },
    ],
    shots: [],
    desktop: {
      summary: 'Un administrador de tareas que se abre sin permisos especiales.',
      needs: 'Para cambiar servicios o cerrar programas de otros usuarios, Windows pide permiso de administrador. En Linux no enseña el uso de la tarjeta gráfica ni qué programas tienen ventana.',
      shots: [
        { image: shot('tareas-pc'), caption: 'Procesos', alt: 'Tareas con Microsoft Teams desplegado: sus cinco procesos, cuatro de ellos de WebView2, con lo que gasta cada uno.' },
        { image: shot('tareas-pc-rendimiento'), caption: 'Rendimiento', alt: 'Uso del procesador en una gráfica de puntos, y el de cada núcleo.' },
        { image: shot('tareas-pc-inicio'), caption: 'Inicio', alt: 'Programas que se abren al iniciar sesión, con un interruptor para cada uno.' },
      ],
    },
  },
];

/** Las que tienen versión para el móvil. */
export const onAndroid = ({ shots }: App) => shots.length > 0;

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

/** Los APK están en GitHub Releases: en git, cada versión pesaría para siempre. */
export const download = ({ version, file }: Release) =>
  `https://github.com/enrikku/MyNothingWeb/releases/download/v${version}/${file}`;

interface DesktopFile {
  file: string;
  bytes: number;
  sha256: string;
}

interface DesktopRelease {
  version: string;
  windows: DesktopFile;
  linux: DesktopFile;
}

/** Los paquetes para ordenador de una app; undefined si no hay. */
export const desktopRelease = (id: GlyphName) => (desktopReleases as Partial<Record<GlyphName, DesktopRelease>>)[id];

export const desktopSystems = [
  { id: 'windows', name: 'Windows', detail: 'Windows 10 u 11, de 64 bits' },
  { id: 'linux', name: 'Linux', detail: 'x64, con escritorio' },
] as const;

/** Van en sus propias Releases, porque no siempre se publican a la vez que las de Android. */
export const downloadDesktop = (version: string, { file }: DesktopFile) =>
  `https://github.com/enrikku/MyNothingWeb/releases/download/desktop-v${version}/${file}`;

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

export const megabytes = (bytes: number) =>
  `${(bytes / 1_000_000).toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} MB`;
