import { Timeline } from "../components/Timeline";

const Experiences = () => (
  <section className="c-space mt-20 md:mt-28" aria-labelledby="experience-title">
    <h2 id="experience-title" className="mb-10 text-4xl font-bold tracking-tight sm:text-5xl">
      Experience <span className="text-cyan-200">&amp;</span> Education<span className="text-orange-300">.</span>
    </h2>
    <Timeline />
  </section>
);

export default Experiences;
