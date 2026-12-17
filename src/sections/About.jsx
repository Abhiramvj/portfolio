import { Globe } from "../components/Globe";
import CopyEmailButton from "../components/CopyEmailButton";

const stack = [
  { area: "Frontend", tools: "Vue.js, React, TypeScript" },
  { area: "Backend", tools: "PHP, Python, Laravel, REST APIs" },
  { area: "Data & cloud", tools: "MySQL, Redis, AWS, Docker" },
];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="c-space mt-20 md:mt-30">
    <div className="flex items-center gap-5">
      <h2 id="about-title" className="font-mono text-sm uppercase tracking-[0.18em] text-cyan-200">
        <span aria-hidden="true" className="text-orange-300">{"// "}</span>
        About me
      </h2>
      <div className="h-px flex-1 bg-gradient-to-r from-cyan-200/30 to-transparent" />
    </div>

    <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        <h3 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Abhiram Santhosh<span className="text-orange-300">.</span>
        </h3>
        <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-slate-300">
          <p>
            I’m a full-stack software developer. I build web applications from
            the ground up. I design how data is stored and shape what
            people see and do on screen.
          </p>
          <p>
            I especially enjoy figuring out how different parts of a system
            fit together. That might mean connecting two services through an
            API, speeding up a slow query, or turning a repetitive task into
            a single click.
          </p>
        </div>
        <div className="mt-7 inline-flex rounded-full bg-gradient-to-r from-cyan-300 to-orange-300 p-px">
          <CopyEmailButton />
        </div>
      </div>

      <div className="relative isolate min-h-80 overflow-hidden rounded-3xl border border-cyan-200/15 bg-gradient-to-b from-midnight to-cyan-950 p-7 text-center lg:min-h-96">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-200">
          IST · UTC +05:30
        </p>
        <h3 className="mt-2 text-2xl font-semibold">Thalassery, Kerala, India</h3>
        <p className="mt-1 text-slate-300">Open to remote work worldwide</p>
        <div aria-hidden="true" className="absolute top-32 left-1/2 -z-10 w-[30rem] -translate-x-1/2">
          <Globe />
        </div>
      </div>
    </div>

    <dl className="mt-10 grid gap-6 border-y border-white/10 py-7 md:grid-cols-3">
      {stack.map(({ area, tools }) => (
        <div key={area} className="border-l-2 border-cyan-300/40 pl-4 transition-colors hover:border-orange-300">
          <dt className="font-mono text-xs uppercase tracking-widest text-cyan-200">{area}</dt>
          <dd className="mt-2 text-lg font-medium">{tools}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default About;
