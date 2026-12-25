import Image from "next/image";
import Chat from "@/components/Chat";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { comparison, contact, faqs, reviews, services, steps } from "@/lib/content";
import mark from "@/public/mark.png";

const Cta = ({ label }: { label: string }) => (
  <a href={contact.dm} target="_blank" rel="noreferrer" className="btn bg-gold-clr-ink hover:bg-ink-clr-gold">{label}</a>
);

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="relative isolate">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_40%,rgb(208_171_104/0.16),transparent_55%)]" />
          <div className="wrap grid min-h-svh items-center gap-12 pt-28 pb-16 md:grid-cols-[3fr_2fr]">
          <div className="*:animate-rise [&>*:nth-child(2)]:[animation-delay:150ms] [&>*:nth-child(3)]:[animation-delay:300ms]">
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">Your products deserve more than a <span className="text-gold italic">DM thread.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-cream/70">We build online stores and business websites that show your whole collection, answer the first questions and bring enquiries straight to you.</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Cta label="See your store for free" />
              <a href="#process" className="underline decoration-gold underline-offset-8">How it works</a>
            </div>
          </div>
          <Image src={mark} alt="" preload className="mx-auto w-48 animate-float md:w-80" />
          </div>
        </section>

        <section className="wrap py-24">
          <Reveal><h2 className="title max-w-2xl">What changes when you own your store</h2></Reveal>
          <div className="mt-12 space-y-4">
            {comparison.map(([before, after]) => (
              <Reveal key={before}>
                <div className="grid overflow-hidden rounded-2xl border border-gold/20 md:grid-cols-2">
                  <p className="p-6 text-cream/50"><span className="block text-sm">In DMs</span>{before}</p>
                  <p className="bg-gold/10 p-6"><span className="block text-sm text-gold">With your store</span>{after}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center"><Cta label="Get your free demo" /></Reveal>
        </section>

        <section id="services" className="wrap py-24">
          <Reveal><h2 className="title max-w-2xl">Built around how you sell</h2></Reveal>
          <div className="mt-12">
            {services.map((s) => (
              <Reveal key={s.title}>
                <div className="grid gap-3 border-t border-gold/20 py-8 transition-all duration-300 hover:bg-panel hover:px-6 md:grid-cols-2">
                  <h3 className="font-serif text-2xl text-gold">{s.title}</h3>
                  <p className="text-cream/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="process" className="bg-panel py-24">
          <div className="wrap">
            <Reveal><h2 className="title">See it before you pay for it</h2></Reveal>
            <ol className="mt-12 grid gap-10 md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 120}>
                    <span className="font-serif text-5xl text-gold">{i + 1}</span>
                    <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                    <p className="mt-2 text-cream/70">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {reviews.length > 0 ? (
          <section id="reviews" className="wrap py-24">
            <Reveal><h2 className="title">What our clients say</h2></Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {reviews.map((r, i) => (
                <Reveal key={r.name} delay={i * 100}>
                  <figure className="h-full rounded-2xl border border-gold/20 bg-panel p-7">
                    <p className="text-sm text-gold">Project: {r.project}</p>
                    <blockquote className="my-5 text-lg">“{r.quote}”</blockquote>
                    <figcaption className="text-cream/60">{r.name}, {r.business}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        ) : (
          <section className="wrap py-24">
            <Reveal>
              <div className="rounded-3xl border border-gold/40 p-8 md:p-14">
                <h2 className="title">Be one of our first clients</h2>
                <p className="my-6 max-w-2xl text-cream/70">Corlane is new. Our first clients get a lower launch price, and in return we ask for an honest review and permission to show the result.</p>
                <Cta label="Ask about the launch price" />
              </div>
            </Reveal>
          </section>
        )}

        <section id="faq" className="wrap max-w-3xl py-24">
          <Reveal><h2 className="title mb-10">Questions owners ask</h2></Reveal>
          {faqs.map((f) => (
            <Reveal key={f.q}>
              <details className="group border-b border-gold/20 py-5">
                <summary className="cursor-pointer text-lg font-semibold transition hover:text-gold">{f.q}</summary>
                <p className="mt-3 text-cream/70 group-open:animate-rise">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </section>

        <section className="bg-gold py-24 text-center text-ink">
          <Reveal className="wrap">
            <h2 className="title">Your next buyer is already looking.</h2>
            <p className="mx-auto my-6 max-w-xl">Send us your page and see what your own store could look like.</p>
            <a href={contact.dm} target="_blank" rel="noreferrer" className="btn bg-ink-clr-gold">Message us on Instagram</a>
          </Reveal>
        </section>
      </main>
      <footer className="wrap flex flex-wrap justify-between gap-4 pt-10 pb-28 text-cream/60">
        <p>© {new Date().getFullYear()} Corlane</p>
        <a href={contact.instagram} target="_blank" rel="noreferrer" className="hover:text-gold">@corlane.store</a>
      </footer>
      <Chat />
    </>
  );
}
