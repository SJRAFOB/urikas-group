/** Adresse des images réduites, créées par scripts/finish-demo.mjs. */
export default function demoImageLoader({ src, width }: { src: string; width: number }): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}/_img/${width}${src}.webp`;
}
