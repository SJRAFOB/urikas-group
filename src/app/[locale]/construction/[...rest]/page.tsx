import { notFound } from "next/navigation";

/** Toute adresse inconnue affiche not-found.tsx. */
export default function UnknownPage() {
  notFound();
}
