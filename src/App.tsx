import { details, event, hero, opportunity } from './config'
import RegistrationForm from './components/RegistrationForm'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <main>
        <section id="register" className="bg-ink text-white" aria-labelledby="hero-heading">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-6 pb-8 sm:pt-10 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-start lg:gap-12 lg:pt-16 lg:pb-16">
            <div className="lg:pt-6">
              <p className="text-sm font-bold uppercase tracking-wide text-accent">{hero.eyebrow}</p>
              <h1
                id="hero-heading"
                className="mt-2 text-[1.75rem] leading-[1.15] font-extrabold sm:mt-3 sm:text-4xl lg:text-5xl"
              >
                {hero.headline}
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-200 sm:mt-4 sm:text-lg">{hero.intro}</p>
              <p className="mt-4 text-base font-semibold text-white sm:mt-5">
                {event.dateLabel}
                <span className="block font-normal text-slate-300">{event.venue}</span>
              </p>
            </div>
            <RegistrationForm />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14" aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-extrabold sm:text-3xl">
            {opportunity.heading}
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {opportunity.steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-bold text-accent"
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl leading-relaxed text-slate-700">{opportunity.audience}</p>
        </section>

        <section className="mx-auto max-w-5xl px-4 pb-12 sm:pb-16" aria-labelledby="details-heading">
          <h2 id="details-heading" className="text-2xl font-extrabold sm:text-3xl">
            {details.heading}
          </h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            {details.rows.map((row) => (
              <div key={row.label} className="border-l-4 border-accent pl-4">
                <dt className="text-sm font-semibold uppercase tracking-wide text-slate-600">{row.label}</dt>
                <dd className="mt-0.5 text-lg font-bold text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </>
  )
}
