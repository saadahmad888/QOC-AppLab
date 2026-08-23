import { readdir, mkdir } from 'fs/promises';
import { exec } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcFolder = path.join(__dirname, 'src/sass/components');
const distFolder = path.join(__dirname, 'dist/assets/components_css');

await mkdir(distFolder, { recursive: true });

const files = await readdir(srcFolder);

for (const file of files) {
  if (file.endsWith('.scss')) {
    const baseName = path.basename(file, '.scss');
    const input = path.join(srcFolder, file);
    const output = path.join(distFolder, baseName.replace(/^_/, '') + '.css');

    exec(`sass "${input}":"${output}"`, (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Error compiling ${file}:`, stderr);
      } else {
        console.log(`✅ Compiled ${file} → ${output}`);
      }
    });
  }
}
