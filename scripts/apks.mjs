// Compila los APK firmados, los deja en public/apk y anota versión, tamaño y huella en src/data/releases.json.
// Con --copy usa los que ya estén compilados.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = join(web, '..');
const apps = ['explorer', 'lectio', 'gastos', 'iconpack'];
const windows = process.platform === 'win32';

if (!process.argv.includes('--copy')) {
  // Sin los iconos personales: llevan diseños de Lux Nothing y la lista de apps de un móvil (docs/adr/0005).
  const tasks = apps.map((app) => `:apps:${app}:assembleRelease`);
  execFileSync(join(root, windows ? 'gradlew.bat' : 'gradlew'), [...tasks, '-PpersonalIcons=false', '--max-workers=3'], {
    cwd: root,
    stdio: 'inherit',
    shell: windows,
  });
}

checkPublicIcons();

const target = join(web, 'public', 'apk');
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const releases = {};
for (const app of apps) {
  const folder = join(root, 'apps', app, 'build', 'outputs', 'apk', 'release');
  const { outputFile, versionName } = JSON.parse(readFileSync(join(folder, 'output-metadata.json'), 'utf8')).elements[0];
  if (outputFile.includes('unsigned')) throw new Error(`${app} está sin firmar: falta keystore.properties`);
  const source = join(folder, outputFile);
  const file = `${app === 'iconpack' ? 'rojo-nothing' : app}-${versionName}.apk`;
  cpSync(source, join(target, file));
  releases[app] = {
    file,
    version: versionName,
    bytes: statSync(source).size,
    sha256: createHash('sha256').update(readFileSync(source)).digest('hex'),
    date: statSync(source).mtime.toISOString().slice(0, 10),
  };
}
writeFileSync(join(web, 'src', 'data', 'releases.json'), JSON.stringify(releases, null, 2) + '\n');
console.table(releases, ['file', 'version', 'bytes', 'date']);

/** Las imágenes que Gradle ha metido en Rojo Nothing: sin los iconos personales solo queda el círculo de fondo. */
function checkPublicIcons() {
  const generated = join(root, 'apps', 'iconpack', 'build', 'generated');
  if (!existsSync(generated)) throw new Error('Rojo Nothing no está compilado');
  const images = readdirSync(generated, { recursive: true })
    .map(String)
    .filter((path) => /release/i.test(path) && path.endsWith('.png') && !path.endsWith('ic_iconback.png'));
  if (images.length > 0) throw new Error(`Rojo Nothing lleva ${images.length} iconos personales: ejecuta «npm run apks» sin --copy`);
}
