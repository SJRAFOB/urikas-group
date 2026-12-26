type Step = { title: string; body: string };

/** Étapes à suivre pour commander, visiter ou demander un prix, numérotées dans la forme du logo. */
export function OrderSteps({ id = "how-to-order", title, steps }: { id?: string; title: string; steps: Step[] }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">{title}</h2>
      <ol className="rise-list mt-10 grid gap-10 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden className="u-shape flex h-16 w-14 items-center justify-center bg-accent pb-1 text-2xl font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
            <p className="mt-2 max-w-[40ch] leading-relaxed">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
