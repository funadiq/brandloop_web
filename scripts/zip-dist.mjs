// Packs dist/ into brandloop-site-<version>.zip for upload to cPanel.
// The files sit at the top of the zip (no dist/ folder), hidden .htaccess included.
import { createWriteStream, existsSync, readFileSync } from 'node:fs';
import { ZipArchive } from 'archiver';

if (!existsSync('dist/index.html')) {
  console.error('dist/ is missing: run `pnpm build` first.');
  process.exit(1);
}
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const name = `brandloop-site-${version}.zip`;
const out = createWriteStream(name);
const zip = new ZipArchive({ zlib: { level: 9 } });
zip.on('error', (e) => {
  throw e;
});
out.on('close', () => console.log(`${name}: ${(zip.pointer() / 1024).toFixed(0)} KB`));
zip.pipe(out);
zip.glob('**/*', { cwd: 'dist', dot: true });
await zip.finalize();
