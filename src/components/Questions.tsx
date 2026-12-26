type QuestionsProps = {
  title: string;
  items: { question: string; answer: string }[];
};

/** Questions fréquentes : une seule réponse ouverte à la fois, sans JavaScript. */
export function Questions({ title, items }: QuestionsProps) {
  return (
    <section id="questions" className="mx-auto max-w-6xl px-4 pt-20">
      <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{title}</h2>
      <div className="rise-list mt-10 grid gap-3">
        {items.map(({ question, answer }) => (
          <details key={question} name="questions" className="group rounded-card bg-white">
            <summary className="flex min-h-16 cursor-pointer list-none items-center rounded-card justify-between gap-4 px-5 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
              {question}
              {/* Le « + » tourne et devient une croix quand la réponse est ouverte. */}
              <span aria-hidden className="text-3xl leading-none transition-transform group-open:rotate-45 motion-reduce:transition-none">
                +
              </span>
            </summary>
            <p className="max-w-[64ch] px-5 pb-6 text-lg leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
