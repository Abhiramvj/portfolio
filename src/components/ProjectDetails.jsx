import { useEffect, useRef } from "react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      onCancel={closeModal}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-3xl border border-cyan-200/20 bg-midnight p-0 text-white shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-md"
    >
      <div className="flex max-h-[88dvh] flex-col bg-gradient-to-br from-navy to-midnight">
        <header className="flex items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <h3 id="project-title" className="text-xl font-bold tracking-tight sm:text-2xl">
            {title}<span className="text-orange-300">.</span>
          </h3>
          <button
            type="button"
            aria-label="Close project"
            onClick={closeModal}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/5 text-2xl transition-colors hover:bg-white/15 focus-visible:outline-cyan-200"
          >
            ×
          </button>
        </header>
        <div className="space-y-5 overflow-y-auto overscroll-contain px-5 pb-6 sm:px-7">
          {image && (
            <img
              src={image}
              alt={`${title} screenshot`}
              className="w-full rounded-xl border border-white/10"
            />
          )}
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {tags.map(({ id, name }) => (
              <li key={id} className="rounded-full bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100">
                {name}
              </li>
            ))}
          </ul>
          <p className="text-lg leading-relaxed text-slate-100">{description}</p>
          <ul className="list-disc space-y-3 pl-5 leading-relaxed text-slate-300 marker:text-orange-300">
            {subDescription.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
        {href && (
          <footer className="flex justify-end border-t border-white/10 px-5 py-4 sm:px-7">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-cyan-200 px-6 font-semibold text-primary transition-colors hover:bg-orange-200 focus-visible:outline-white sm:w-auto"
            >
              {href.startsWith("https://github.com/") ? "View on GitHub" : "View live demo"}
              <span aria-hidden="true">↗</span>
            </a>
          </footer>
        )}
      </div>
    </dialog>
  );
};

export default ProjectDetails;
