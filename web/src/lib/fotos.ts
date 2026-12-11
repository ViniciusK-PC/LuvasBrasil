import type { Falha } from "./tipos";

export const TIPOS_DE_FOTO = "image/jpeg,image/png,image/webp";

/** Larguras em que cada foto é guardada, com o nome que a API espera. */
const TAMANHOS = { arquivos: 900, miniaturas: 440 };

/**
 * Deixa as fotos leves ainda no navegador, antes de enviar: a loja abre mais rápido e o envio cabe no limite da
 * Vercel (4,5 MB). De quebra, tira o que a câmera anota na foto, como o lugar onde ela foi feita.
 */
export async function prepararFotos(fotos: File[]): Promise<FormData | Falha> {
  const envio = new FormData();
  for (const foto of fotos) {
    try {
      const imagem = await createImageBitmap(foto);
      for (const [campo, largura] of Object.entries(TAMANHOS)) envio.append(campo, await reduzir(imagem, largura), foto.name);
      imagem.close();
    } catch {
      return { mensagem: `Não conseguimos abrir a foto “${foto.name}”. Envie em JPG, PNG ou WebP.`, erros: {} };
    }
  }
  return envio;
}

async function reduzir(imagem: ImageBitmap, largura: number): Promise<Blob> {
  const escala = Math.min(1, largura / imagem.width);
  const tela = document.createElement("canvas");
  tela.width = Math.round(imagem.width * escala);
  tela.height = Math.round(imagem.height * escala);
  const pincel = tela.getContext("2d")!;
  pincel.imageSmoothingQuality = "high";
  pincel.drawImage(imagem, 0, 0, tela.width, tela.height);

  const gravar = (tipo: string) => new Promise<Blob | null>((pronto) => tela.toBlob(pronto, tipo, 0.75));
  const webp = await gravar("image/webp");
  if (webp?.type === "image/webp") return webp;

  // O Safari não grava WebP. O JPG não tem transparência, então o fundo fica branco.
  pincel.globalCompositeOperation = "destination-over";
  pincel.fillStyle = "#fff";
  pincel.fillRect(0, 0, tela.width, tela.height);
  const jpg = await gravar("image/jpeg");
  if (!jpg) throw new Error("O navegador não gravou a foto.");
  return jpg;
}
