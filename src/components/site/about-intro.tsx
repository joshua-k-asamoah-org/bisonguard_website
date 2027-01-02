import { Reveal } from "@/components/motion";
import { H2, Section } from "@/components/site/ui";

/** Who we are and our mission. Shown on the home page and on the About page. */
export function AboutIntro() {
  return (
    <Section tone="white" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.22em] text-orange-btn uppercase">About us</p>
          <H2 id="about-title" className="mt-4">
            A smart infrastructure company
          </H2>
          <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-ink-2">
            <p>
              InfiniCity Labs provides automated data collection, AI-driven analysis and engineering consulting for transportation agencies and municipalities. We
              bring engineering expertise and artificial intelligence together to solve complex challenges across transportation infrastructure and mobility.
            </p>
            <p>
              Our work turns everyday field data into reliable insight. That includes infrastructure condition assessments, asset inventories, traffic and mobility
              data, and safety analysis, delivered through platforms built for the people who manage transportation networks. With current, objective information in
              hand, agencies can plan maintenance with confidence, direct limited budgets where they matter most, and build transportation systems that are safer and
              more efficient for everyone who depends on them.
            </p>
          </div>
        </div>
        <Reveal className="lg:col-span-4 lg:col-start-9">
          <div className="bg-navy p-7 text-white sm:p-9">
            <p className="font-mono text-xs tracking-[0.22em] text-orange uppercase">Our mission</p>
            <p className="mt-5 text-[1.1875rem] leading-relaxed font-medium text-white">
              To advance how transportation infrastructure is measured, managed and improved, using data analytics, digital twins and intelligent systems that help
              communities build networks that are safer, more efficient and more sustainable.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
