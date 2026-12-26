"use client";

import { useState } from "react";
import { buildMessage, getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import { getMessageAnswers, getVisibleFields, type Answers, type MessageField } from "@/config/message-fields";
import { WhatsAppIcon } from "./WhatsAppIcon";

type MessageBuilderProps = {
  id: string;
  title: string;
  body: string;
  /** Première phrase du message. */
  intro: string;
  fields: MessageField[];
  labels: { preview: string; send: string; privacy: string };
};

/**
 * Le visiteur répond à quelques questions, et son message WhatsApp s'écrit sous ses yeux.
 * Une réponse peut ouvrir des questions plus précises (showIf).
 * Rien n'est envoyé ni gardé par le site : c'est le visiteur qui envoie le message.
 */
export function MessageBuilder({ id, title, body, intro, fields, labels }: MessageBuilderProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const message = buildMessage(intro, getMessageAnswers(fields, answers));
  const url = getWhatsAppUrl(whatsappNumber, message);

  const set = (field: string, values: string[]) => setAnswers((current) => ({ ...current, [field]: values }));

  function toggle(field: string, option: string, checked: boolean) {
    const others = (answers[field] ?? []).filter((value) => value !== option);
    set(field, checked ? [...others, option] : others);
  }

  return (
    <section id={id} className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{title}</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{body}</p>
          <div className="mt-10 grid gap-8">
            {getVisibleFields(fields, answers).map((field) =>
              field.type === "text" ? (
                <label key={field.id} className="photo-fade block max-w-md">
                  <span className="text-lg font-semibold">{field.label}</span>
                  <input
                    type="text"
                    maxLength={80}
                    autoComplete="off"
                    placeholder={field.placeholder}
                    value={answers[field.id]?.[0] ?? ""}
                    onChange={(event) => set(field.id, [event.target.value])}
                    className="mt-3 block min-h-12 w-full rounded-md bg-white px-4 text-ink placeholder:text-ink/65 focus-visible:outline-white"
                  />
                </label>
              ) : (
                <fieldset key={field.id} className="photo-fade">
                  <legend className="text-lg font-semibold">{field.label}</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {field.options.map((option) => (
                      <label
                        key={option.id}
                        className="inline-flex min-h-12 cursor-pointer items-center rounded-md px-5 font-medium outline-2 -outline-offset-2 outline-white has-checked:bg-white has-checked:text-ink has-focus-visible:outline-4 has-focus-visible:outline-offset-3"
                      >
                        <input
                          type={field.type === "one" ? "radio" : "checkbox"}
                          name={`${id}-${field.id}`}
                          checked={answers[field.id]?.includes(option.id) ?? false}
                          onChange={(event) =>
                            field.type === "one"
                              ? set(field.id, [option.id])
                              : toggle(field.id, option.id, event.target.checked)
                          }
                          className="sr-only"
                        />
                        {option.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ),
            )}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h3 className="text-lg font-semibold">{labels.preview}</h3>
          <p className="mt-3 rounded-lg rounded-tr-none bg-[#D9FDD3] p-5 leading-relaxed wrap-anywhere whitespace-pre-line text-ink">
            {message}
          </p>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-md bg-[#25D366] px-6 font-semibold text-ink hover:bg-white focus-visible:outline-white"
            >
              <WhatsAppIcon className="size-6" />
              {labels.send}
            </a>
          )}
          <p className="mt-5 max-w-[44ch] leading-relaxed">{labels.privacy}</p>
        </div>
      </div>
    </section>
  );
}
