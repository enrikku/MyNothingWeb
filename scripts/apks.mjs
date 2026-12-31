// Compila los APK firmados, los deja en la carpeta apk y anota versión, tamaño y huella en src/data/releases.json.
// Con nombres (npm run apks -- criba) solo cambia esas apps y deja las demás como están.
// Con --copy usa los que ya estén compilados. El proyecto de las apps se busca en ../MyNothing, o donde diga MYNOTHING_DIR.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const root = resolve(process.env.MYNOTHING_DIR ?? join(web, '..', 'MyNothing'));
const all = ['explorer', 'lectio', 'gastos', 'vinilo', 'surco', 'criba', 'huella', 'pliego', 'iconpack'];
const chosen = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const unknown = chosen.filter((app) => !all.includes(app));
if (unknown.length > 0) throw new Error(`No conozco estas apps: ${unknown.join(', ')}`);
const apps = chosen.length > 0 ? chosen : all;
const windows = process.platform === 'win32';

if (!existsSync(join(root, 'settings.gradle.kts'))) {
  throw new Error(`No encuentro el proyecto de las apps en ${root}: indica su carpeta en MYNOTHING_DIR`);
}

if (!process.argv.includes('--copy')) {
  const tasks = apps.map((app) => `:apps:${app}:assembleRelease`);
  execFileSync(join(root, windows ? 'gradlew.bat' : 'gradlew'), [...tasks, '--max-workers=3'], {
    cwd: root,
    stdio: 'inherit',
    shell: windows,
  });
}

const target = join(web, 'apk');
const list = join(web, 'src', 'data', 'releases.json');
const previous = chosen.length > 0 ? JSON.parse(readFileSync(list, 'utf8')) : {};
if (chosen.length === 0) rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const updated = {};
for (const app of apps) {
  const folder = join(root, 'apps', app, 'build', 'outputs', 'apk', 'release');
  const { outputFile, versionName } = JSON.parse(readFileSync(join(folder, 'output-metadata.json'), 'utf8')).elements[0];
  if (outputFile.includes('unsigned')) throw new Error(`${app} está sin firmar: falta keystore.properties`);
  const source = join(folder, outputFile);
  const file = `${app === 'iconpack' ? 'lacre' : app}-${versionName}.apk`;
  if (previous[app]) rmSync(join(target, previous[app].file), { force: true });
  cpSync(source, join(target, file));
  updated[app] = {
    file,
    version: versionName,
    bytes: statSync(source).size,
    sha256: createHash('sha256').update(readFileSync(source)).digest('hex'),
    date: statSync(source).mtime.toISOString().slice(0, 10),
  };
}
const merged = { ...previous, ...updated };
const releases = Object.fromEntries(all.filter((app) => merged[app]).map((app) => [app, merged[app]]));
writeFileSync(list, JSON.stringify(releases, null, 2) + '\n');
console.table(releases, ['file', 'version', 'bytes', 'date']);
