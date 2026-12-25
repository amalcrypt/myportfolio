import Reveal from './Reveal';
import RevealHeading from './RevealHeading';
import SectionHeader from './SectionHeader';
import { journey } from '../data';
import { useInView } from '../hooks';

export default function Journey() {
  const [ref, inView] = useInView({ once: true, threshold: 0.2 });

  return (
    <section id="journey" className="px-6 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="04" label="Journey" note="How I got here" />
        <RevealHeading
          parts={['From MCA to ', { text: 'agentic AI', em: true }, '.']}
          className="mt-10 max-w-3xl text-4xl sm:text-5xl lg:text-6xl lg:tracking-[-0.035em]"
        />

        {/* One rail links the steps: down the side on phones, across the top from md up.
            The rail and dots stay put; only the text beside them animates in. */}
        <div ref={ref} className={`relative mt-16 ${inView ? 'is-visible' : ''}`}>
          <span
            aria-hidden="true"
            className="line-draw absolute bottom-0 left-[5px] top-2 w-px bg-gradient-to-b from-line via-line to-transparent md:bottom-auto md:left-0 md:top-[5px] md:h-px md:w-full md:bg-gradient-to-r"
          />
          <ol className="grid gap-12 md:grid-cols-3 md:gap-8">
            {journey.map((step, i) => (
              <li key={step.title} className="relative pl-8 md:pl-0 md:pt-9">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-[3px] h-[11px] w-[11px] rounded-full border md:top-0 ${
                    step.current ? 'border-accent bg-accent' : 'border-muted bg-paper'
                  }`}
                />
                <Reveal delay={i * 120}>
                  <p className="font-mono text-xs text-muted">{step.period}</p>
                  <h3 className="mt-3 text-xl">{step.title}</h3>
                  <p className="mt-1 text-[15px] text-ink">{step.place}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{step.text}</p>
                  <p className="mt-4 font-mono text-xs text-muted">{step.tags.join(' / ')}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
