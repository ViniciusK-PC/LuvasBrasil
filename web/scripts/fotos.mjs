// Prepara as fotos dos produtos para a internet: lê as originais em api/data/uploads e grava cada uma em
// public/uploads em dois tamanhos. Rode com: node scripts/fotos.mjs
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const ORIGEM = new URL("../../api/data/uploads/", import.meta.url);
const DESTINO = new URL("../public/uploads/", import.meta.url);

await mkdir(new URL("p/", DESTINO), { recursive: true });
const prontas = new Set(await readdir(new URL("p/", DESTINO)));
const novas = (await readdir(ORIGEM)).filter((arquivo) => !prontas.has(arquivo));

async function reduzir(foto, arquivo, largura, pasta) {
  const imagem = sharp(foto).rotate().resize({ width: largura, withoutEnlargement: true });
  const formato = arquivo.endsWith(".webp") ? imagem.webp({ quality: 70, effort: 6 }) : imagem.jpeg({ quality: 75, mozjpeg: true });
  await writeFile(new URL(arquivo, pasta), await (arquivo.endsWith(".png") ? imagem.png() : formato).toBuffer());
}

async function trabalhar() {
  for (let arquivo; (arquivo = novas.pop()); ) {
    const foto = await readFile(new URL(arquivo, ORIGEM));
    await reduzir(foto, arquivo, 900, DESTINO);
    await reduzir(foto, arquivo, 440, new URL("p/", DESTINO));
  }
}

const total = novas.length;
await Promise.all(Array.from({ length: 6 }, trabalhar));
console.log(`${total} fotos preparadas.`);
