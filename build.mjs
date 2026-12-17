import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/images', { recursive: true });
for (const file of ['index.html', 'style.css', 'app.js']) await copyFile(file, 'dist/' + file);
for (const file of [
  'method_v60_pour_1797466789913.jpg',
  'method_french_press_1797466789303.jpg',
  'method_aeropress_craft_1797466790165.jpg',
  'method_moka_italian_1797466791558.jpg'
]) await copyFile('src/assets/images/' + file, 'dist/images/' + file);
