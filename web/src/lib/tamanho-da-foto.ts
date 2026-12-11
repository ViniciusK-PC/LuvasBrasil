/**
 * Escolhe o arquivo de cada imagem do site (veja `images` em next.config.ts). As fotos dos produtos têm uma versão
 * pequena, em /uploads/p; as outras imagens têm um tamanho só.
 */
export default function tamanhoDaFoto({ src, width }: { src: string; width: number }) {
  return width > 640 ? src : src.replace(/^\/uploads\//, "/uploads/p/");
}
