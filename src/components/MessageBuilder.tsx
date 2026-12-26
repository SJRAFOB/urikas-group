"use client";

import { useState } from "react";
import { buildMessage, getWhatsAppUrl, whatsappNumber } from "@/config/contact";
import {
  cleanAmount,
  cleanNumber,
  getChosen,
  getMessageAnswers,
  getVisibleFields,
  type Answers,
  type FieldOption,
  type MessageField,
} from "@/config/message-fields";
import { WhatsAppIcon } from "./WhatsAppIcon";

type MessageBuilderProps = {
  id: string;
  title: string;
  body: string;
  /** Première phrase du message. */
  intro: string;
  fields: MessageField[];
  labels: Labels;
};

type Labels = Record<"preview" | "send" | "privacy" | "length" | "width" | "number" | "amount", string>;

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
    <section id={id} className="panel bg-brand-dark text-white">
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
                    className="mt-3 block min-h-12 w-full rounded-2xl bg-white px-4 text-ink placeholder:text-ink/65 focus-visible:outline-white"
                  />
                </label>
              ) : (
                <fieldset key={field.id} className="photo-fade">
                  <legend className="text-lg font-semibold">{field.label}</legend>
                  {field.type === "size" || field.type === "money" ? (
                    <Measure
                      name={`${id}-${field.id}`}
                      field={field}
                      given={answers[field.id] ?? []}
                      onChange={(values) => set(field.id, values)}
                      labels={labels}
                    />
                  ) : (
                    <Choices
                      type={field.type === "one" ? "radio" : "checkbox"}
                      name={`${id}-${field.id}`}
                      options={field.options}
                      chosen={answers[field.id] ?? []}
                      onChoose={(option, checked) =>
                        field.type === "one" ? set(field.id, [option]) : toggle(field.id, option, checked)
                      }
                    />
                  )}
                </fieldset>
              ),
            )}
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <h3 className="text-lg font-semibold">{labels.preview}</h3>
          <p className="mt-3 rounded-3xl rounded-tr-md bg-[#D9FDD3] p-5 leading-relaxed wrap-anywhere whitespace-pre-line text-ink">
            {message}
          </p>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-12 items-center gap-3 press rounded-full bg-[#25D366] px-6 font-semibold text-ink hover:bg-white focus-visible:outline-white"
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

type ChoicesProps = {
  type: "radio" | "checkbox";
  name: string;
  options: FieldOption[];
  chosen: string[];
  onChoose: (option: string, checked: boolean) => void;
};

/** Réponses à cocher, en forme de boutons. */
function Choices({ type, name, options, chosen, onChoose }: ChoicesProps) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option.id}
          className="inline-flex min-h-12 cursor-pointer items-center press rounded-full px-5 font-medium outline-2 -outline-offset-2 outline-white has-checked:bg-white has-checked:text-ink has-focus-visible:outline-4 has-focus-visible:outline-offset-3"
        >
          <input
            type={type}
            name={name}
            checked={chosen.includes(option.id)}
            onChange={(event) => onChoose(option.id, event.target.checked)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}

type MeasureProps = {
  name: string;
  field: Extract<MessageField, { type: "size" | "money" }>;
  /** [unité, nombre, nombre] */
  given: string[];
  onChange: (values: string[]) => void;
  labels: Labels;
};

/** Nombre à écrire, avec son unité toujours visible dans la case. */
function Measure({ name, field, given, onChange, labels }: MeasureProps) {
  const [, first = "", second = ""] = given;

  if (field.type === "money") {
    const periods = field.periods ?? [];
    const period = getChosen(periods, given[0]);
    return (
      <>
        {periods.length > 0 && (
          <Choices type="radio" name={name} options={periods} chosen={[period?.id ?? ""]} onChoose={(id) => onChange([id, first])} />
        )}
        <NumberBox
          label={labels.amount}
          before="₦"
          after={period?.label}
          inputMode="numeric"
          value={first}
          // Pendant la frappe, on garde le texte tel quel pour ne pas déplacer le curseur.
          onChange={(text) => onChange([period?.id ?? "", text.replace(/[^\d,]/g, "").slice(0, 15)])}
          onBlur={() => onChange([period?.id ?? "", cleanAmount(first)])}
        />
      </>
    );
  }

  const unit = getChosen(field.units, given[0]);
  if (!unit) return null;

  function chooseUnit(id: string) {
    // « 50 » pieds ne doit pas devenir « 50 » parcelles.
    const sameSides = getChosen(field.type === "size" ? field.units : [], id)?.sides === unit?.sides;
    onChange(sameSides ? [id, first, second] : [id]);
  }

  return (
    <>
      {field.units.length > 1 && <Choices type="radio" name={name} options={field.units} chosen={[unit.id]} onChoose={chooseUnit} />}
      <div className="flex max-w-md gap-3">
        <NumberBox
          label={unit.sides === 2 ? labels.length : labels.number}
          after={unit.label}
          inputMode="decimal"
          value={first}
          onChange={(text) => onChange([unit.id, cleanNumber(text), second])}
        />
        {unit.sides === 2 && (
          <NumberBox
            label={labels.width}
            after={unit.label}
            inputMode="decimal"
            value={second}
            onChange={(text) => onChange([unit.id, first, cleanNumber(text)])}
          />
        )}
      </div>
    </>
  );
}

type NumberBoxProps = {
  label: string;
  before?: string;
  after?: string;
  inputMode: "decimal" | "numeric";
  value: string;
  onChange: (text: string) => void;
  onBlur?: () => void;
};

function NumberBox({ label, before, after, inputMode, value, onChange, onBlur }: NumberBoxProps) {
  return (
    <label className="mt-4 block w-full max-w-md min-w-0">
      <span className="font-medium">{label}</span>
      <span className="mt-2 flex min-h-12 items-center gap-2 rounded-2xl bg-white px-4 text-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white">
        {before && <span className="font-semibold">{before}</span>}
        <input
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          className="min-h-12 w-full min-w-0 bg-transparent outline-none"
        />
        {after && <span className="shrink-0 font-medium">{after}</span>}
      </span>
    </label>
  );
}
