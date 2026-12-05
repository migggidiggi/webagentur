export default function image({ src, width }: { src: string; width: number }) {
  return src.startsWith("/fotos/") ? `/f/${width}/${src.slice(7).replace(/\.jpg$/, ".webp")}` : src;
}
