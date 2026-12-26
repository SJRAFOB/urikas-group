import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";
import { quoteQuestions } from "@/data/quote-questions";
import { cleanAmount, cleanNumber, getMessageAnswers, getVisibleFields, type Answers, type MessageField } from "./message-fields";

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
    else if ("options" in question) expect(Object.keys(text.options ?? {}).sort()).toEqual([...question.options].sort());

    const earlier = quoteQuestions.slice(0, quoteQuestions.indexOf(question));
    for (const { field, is } of question.showIf ?? []) {
      const parent = earlier.find(({ id }) => id === field);
      expect(parent, `${field} doit venir avant`).toBeDefined();
      if (is && parent && "options" in parent) expect(parent.options).toEqual(expect.arrayContaining([...is]));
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

describe("mesures", () => {
  const size: MessageField = {
    id: "s", type: "size", label: "Size",
    units: [{ id: "feet", label: "feet", sides: 2 }, { id: "plots", label: "plot(s)", sides: 1 }],
  };
  const rent: MessageField = { id: "r", type: "money", label: "Rent", periods: [{ id: "year", label: "per year" }, { id: "month", label: "per month" }] };
  const price: MessageField = { id: "p", type: "money", label: "Price" };
  const read = (field: MessageField, given: string[]) => getMessageAnswers([field], { [field.id]: given })[0].values;

  it("écrit toujours l'unité avec la taille", () => {
    expect(read(size, ["feet", "50", "100"])).toEqual(["50 × 100 feet"]);
    expect(read(size, ["", "50", ""])).toEqual(["50 × ? feet"]);
    expect(read(size, ["plots", "2", "9"])).toEqual(["2 plot(s)"]);
    expect(read(size, ["feet", "", ""])).toEqual([]);
    expect(read(size, [])).toEqual([]);
  });

  it("écrit les montants en nairas, avec la période", () => {
    expect(read(price, ["", "25000000"])).toEqual(["₦25,000,000"]);
    expect(read(rent, ["", "800000"])).toEqual(["₦800,000 per year"]);
    expect(read(rent, ["month", "70,000"])).toEqual(["₦70,000 per month"]);
    expect(read(rent, ["month", ""])).toEqual([]);
  });

  it("nettoie ce qui est écrit", () => {
    expect(cleanNumber("4,5 m")).toBe("4.5");
    expect(cleanNumber("abc")).toBe("");
    expect(cleanNumber("12.345")).toBe("12.34");
    expect(cleanAmount("₦ 1 500 000")).toBe("1,500,000");
    expect(cleanAmount("000")).toBe("");
  });
});
