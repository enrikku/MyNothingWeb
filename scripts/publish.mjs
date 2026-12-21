// Sube a GitHub Releases los APK de la carpeta apk que anota src/data/releases.json. Cada versión tiene su Release: v1.0.1…
// Necesita gh con la sesión iniciada. Un APK ya publicado no se sustituye: para cambiarlo, sube la versión.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = join(dirname(fileURLToPath(import.meta.url)), '..');
const releases = Object.values(JSON.parse(readFileSync(join(web, 'src', 'data', 'releases.json'), 'utf8')));
const gh = (...args) => execFileSync('gh', args, { cwd: web, encoding: 'utf8' });
const published = JSON.parse(gh('release', 'list', '--limit', '1000', '--json', 'tagName')).map(({ tagName }) => tagName);

for (const version of new Set(releases.map((release) => release.version))) {
  const tag = `v${version}`;
  const exists = published.includes(tag);
  const assets = exists ? JSON.parse(gh('release', 'view', tag, '--json', 'assets')).assets : [];
  const missing = [];
  for (const { file, sha256 } of releases.filter((release) => release.version === version)) {
    const asset = assets.find(({ name }) => name === file);
    if (asset) {
      if (asset.digest && asset.digest !== `sha256:${sha256}`) throw new Error(`${file} ya está publicado y es otro: sube la versión`);
      continue;
    }
    const path = join(web, 'apk', file);
    if (!existsSync(path)) throw new Error(`Falta ${path}: pasa antes npm run apks`);
    if (createHash('sha256').update(readFileSync(path)).digest('hex') !== sha256) throw new Error(`${file} no coincide con releases.json`);
    missing.push(path);
  }
  if (missing.length === 0) {
    console.log(`${tag}: ya estaba completa`);
  } else if (exists) {
    gh('release', 'upload', tag, ...missing);
    console.log(`${tag}: ${missing.length} APK añadidos`);
  } else {
    const notes = 'Descarga cada app desde su página, con las instrucciones: https://mynothing.vercel.app';
    gh('release', 'create', tag, ...missing, '--target', 'main', '--title', `MyNothing ${version}`, '--notes', notes);
    console.log(`${tag}: creada con ${missing.length} APK`);
  }
}
