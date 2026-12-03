import { skills } from '../../data/skills'

/** Competências: uma lista só, sem repetir o mesmo conteúdo em faixas decorativas. */
export function Skills() {
  return (
    <section id="competencias" aria-labelledby="skills-title" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <h2 id="skills-title" className="font-display max-w-[16ch] text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02]">
          Ferramentas do meu dia a dia
        </h2>
        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-10">
          {skills.map((g) => (
            <div key={g.title} className="border-t border-bone/15 pt-5">
              <h3 className="mb-6 text-sm font-medium text-bone-dim">{g.title}</h3>
              <ul className="flex flex-wrap gap-x-8 gap-y-3">
                {g.items.map((s) => (
                  <li key={s} className="font-display text-3xl font-medium md:text-4xl">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
