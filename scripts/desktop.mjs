// Publica las apps de Windows y Linux: baja los paquetes de la última Release de MyNothingDesktop (privado), los sube a una Release de
// este repositorio (público) y anota versión, tamaño y huella en src/data/desktop.json. Con una versión (npm run desktop -- 0.1.0), esa.
// Necesita gh con la sesión iniciada. Lo ya publicado no se sustituye: para cambiarlo, sube la versión.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = 'enrikku/MyNothingDesktop';
const apps = ['explorer', 'lectio', 'gastos', 'vinilo', 'surco', 'tareas', 'pliego'];
const gh = (...args) => execFileSync('gh', args, { cwd: web, encoding: 'utf8' });

const version = process.argv[2] ?? JSON.parse(gh('release', 'view', '-R', source, '--json', 'tagName')).tagName.slice(1);
const tag = `desktop-v${version}`;
const folder = join(web, 'desktop');
rmSync(folder, { recursive: true, force: true });
mkdirSync(folder);
gh('release', 'download', `v${version}`, '-R', source, '-D', folder);

const describe = (file) => {
  const content = readFileSync(join(folder, file));
  return { file, bytes: content.length, sha256: createHash('sha256').update(content).digest('hex') };
};
const releases = Object.fromEntries(
  apps.map((app) => [
    app,
    { version, windows: describe(`${app}-${version}-win-x64.zip`), linux: describe(`${app}-${version}-linux-x64.tar.gz`) },
  ]),
);

const files = Object.values(releases).flatMap(({ windows, linux }) => [windows, linux]);
const published = JSON.parse(gh('release', 'list', '--limit', '1000', '--json', 'tagName')).some(({ tagName }) => tagName === tag);
if (published) {
  const { assets } = JSON.parse(gh('release', 'view', tag, '--json', 'assets'));
  for (const { file, sha256 } of files) {
    if (assets.find(({ name }) => name === file)?.digest !== `sha256:${sha256}`) throw new Error(`${tag} ya está publicada y ${file} es otro: sube la versión`);
  }
  console.log(`${tag}: ya estaba completa`);
} else {
  const notes = 'Explorer, Lectio, Gastos, Vinilo, Surco, Tareas y Pliego para Windows y Linux. Descarga cada app desde su página, con las instrucciones: https://mynothing.vercel.app';
  const paths = files.map(({ file }) => join(folder, file));
  // La última sigue siendo la de Android.
  gh('release', 'create', tag, ...paths, '--target', 'main', '--title', `MyNothing para Windows y Linux ${version}`, '--notes', notes, '--latest=false');
  console.log(`${tag}: creada con ${files.length} paquetes`);
}

writeFileSync(join(web, 'src', 'data', 'desktop.json'), JSON.stringify(releases, null, 2) + '\n');
console.table(files);
