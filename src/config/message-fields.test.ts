import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { quoteQuestions } from "@/data/quote-questions";
import { getMessageAnswers, getVisibleFields, type Answers, type MessageField } from "./message-fields";

const visible = (answers: Answers) => getVisibleFields(quoteQuestions, answers).map(({ id }) => id);
const common = ["place", "budget", "ready"];

describe("parcours de la demande de prix", () => {
  it("commence par une seule question", () => {
    expect(visible({})).toEqual(["work"]);
  });

  it("maison : la suite dépend de l'avancement et du type", () => {
    expect(visible({ work: ["house"] })).toEqual(["work", "stage", "houseType", "start", ...common]);
    expect(visible({ work: ["house"], stage: ["started"], houseType: ["flats"] })).toEqual([
      "work", "stage", "landSize", "built", "houseType", "flats", "start", ...common,
    ]);
    expect(visible({ work: ["house"], stage: ["idea"], houseType: ["duplex"] })).toEqual([
      "work", "stage", "houseType", "bedrooms", "start", ...common,
    ]);
  });

  it("agrandissement : un étage demande des détails sur le bâtiment", () => {
    expect(visible({ work: ["extension"], add: ["kitchen", "floor"] })).toEqual([
      "work", "add", "currentFloors", "currentRoof", "extensionSize", "start", ...common,
    ]);
  });

  it("réparations : chaque choix ouvre sa question", () => {
    expect(visible({ work: ["repairs"], repair: ["roof", "paint"] })).toEqual([
      "work", "repair", "roofProblem", "paintArea", "urgency", ...common,
    ]);
  });

  it("oublie l'ancien parcours quand le visiteur change d'avis", () => {
    const answers = { work: ["other"], repair: ["roof"], roofProblem: ["leak"], stage: ["started"], built: ["walls"] };
    expect(visible(answers)).toEqual(["work", "description", "start", ...common]);
  });
});

describe("questions", () => {
  const texts: Record<string, { label: string; short: string; options?: Record<string, string>; placeholder?: string }> =
    messages.construction.ask.fields;

  it("n'a ni doublon ni texte en trop", () => {
    expect(Object.keys(texts).sort()).toEqual(quoteQuestions.map(({ id }) => id).sort());
  });

  it.each(quoteQuestions)("$id : textes complets et conditions valides", (question) => {
    const text = texts[question.id];
    expect(text.label && text.short).toBeTruthy();
    if (question.type === "text") expect(text.placeholder).toBeTruthy();
    else expect(Object.keys(text.options ?? {}).sort()).toEqual([...question.options].sort());

    const earlier = quoteQuestions.slice(0, quoteQuestions.indexOf(question));
    for (const { field, is } of question.showIf ?? []) {
      const parent = earlier.find(({ id }) => id === field);
      expect(parent, `${field} doit venir avant`).toBeDefined();
      if (is && parent && parent.type !== "text") expect(parent.options).toEqual(expect.arrayContaining([...is]));
    }
  });
});

describe("réponses écrites dans le message", () => {
  const fields: MessageField[] = [
    { id: "a", type: "one", label: "Question?", short: "Short", options: [{ id: "x", label: "X" }, { id: "y", label: "Y" }] },
    { id: "b", type: "many", label: "B", options: [{ id: "1", label: "One" }, { id: "2", label: "Two" }], showIf: [{ field: "a", is: ["x"] }] },
  ];

  it("suit l'ordre des choix et ignore les questions cachées", () => {
    expect(getMessageAnswers(fields, { a: ["x"], b: ["2", "1"] })).toEqual([
      { label: "Short", values: ["X"] },
      { label: "B", values: ["One", "Two"] },
    ]);
    expect(getMessageAnswers(fields, { a: ["y"], b: ["1"] })).toEqual([{ label: "Short", values: ["Y"] }]);
  });
});
