import Image from "next/image";
import { WhatsAppButton } from "./WhatsAppButton";

type PhotoBandProps = {
  id: string;
  title: string;
  body: string;
  /** Message WhatsApp prêt à envoyer. */
  message: string;
  photo: { src: string; alt: string };
};

/** Bande sur toute la largeur : texte à gauche, photo à droite. */
export function PhotoBand({ id, title, body, message, photo }: PhotoBandProps) {
  return (
    <section id={id} className="panel bg-brand-dark text-white">
      <div className="grid lg:grid-cols-2">
        <div className="px-4 py-16 lg:ml-auto lg:w-full lg:max-w-[36rem] lg:py-24 lg:pr-14">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{title}</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{body}</p>
          <div className="mt-8">
            <WhatsAppButton message={message} />
          </div>
        </div>
        <div className="photo-zoom panel relative m-3 min-h-72 overflow-clip md:m-4">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="photo-drift object-cover" />
        </div>
      </div>
    </section>
  );
}
