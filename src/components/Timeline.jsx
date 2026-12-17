import { experiences } from "../constants";

export const Timeline = () => (
  <ol className="relative before:absolute before:inset-y-5 before:left-5 before:w-px before:bg-gradient-to-b before:from-cyan-300 before:via-orange-300/50 before:to-transparent md:before:left-[calc(25%+1.25rem)]">
    {experiences.map(({ category, date, title, job, contents }) => {
      const work = category === "Work";
      return (
        <li key={title} className="relative grid grid-cols-[1fr] pl-14 pb-12 last:pb-0 md:grid-cols-[25%_1fr] md:pl-0">
          <div className="mb-3 pr-4 md:pt-2">
            <p className={`font-mono text-xs uppercase tracking-widest ${work ? "text-cyan-200" : "text-orange-300"}`}>
              {category}
            </p>
            <p className="mt-1 text-sm text-slate-300 lg:text-base">{date}</p>
          </div>
          <div className="md:relative md:pl-16">
            <span className={`absolute top-0 left-0 grid size-10 place-items-center rounded-full border bg-midnight ${work ? "border-cyan-300/40 text-cyan-200" : "border-orange-300/40 text-orange-300"}`}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d={work
                  ? "M3 7h18v13H3z M8 7V4h8v3 M3 11l9 3 9-3 M12 12v4"
                  : "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8"} />
              </svg>
            </span>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
            <p className="mt-1 text-slate-300 sm:text-lg">{job}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 leading-relaxed text-slate-400 marker:text-slate-500">
              {contents.map((point) => <li key={point}>{point}</li>)}
            </ul>
          </div>
        </li>
      );
    })}
  </ol>
);
