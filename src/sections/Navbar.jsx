import { useRef, useState } from "react";

const links = ["Home", "About", "Work", "Contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef(null);

  return (
    <header className="fixed inset-x-0 top-3 z-30 mx-auto max-w-7xl c-space sm:top-5">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center justify-between rounded-3xl border border-white/15 bg-primary/80 py-2 pr-2 pl-5 shadow-xl shadow-black/20 backdrop-blur-xl sm:rounded-full sm:pl-6"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            setIsOpen(false);
            toggle.current.focus();
          }
        }}
      >
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white"
        >
          <span aria-hidden="true" className="font-mono text-base text-cyan-300">
            &lt;/&gt;
          </span>
          <span>Abhiram<span className="text-orange-300">.</span></span>
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-links"
          onClick={() => setIsOpen(!isOpen)}
          className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-cyan-200 sm:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={isOpen ? "M6 6L18 18M6 18L18 6" : "M3 8H21M3 16H21"} />
          </svg>
        </button>
        <ul
          id="main-links"
          className={`${isOpen ? "flex" : "hidden"} w-full flex-col gap-1 pt-2 pr-3 pb-3 sm:flex sm:w-auto sm:flex-row sm:p-0 md:gap-3`}
        >
          {links.map((label) => (
            <li key={label}>
              <a
                href={`#${label.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className={`flex min-h-11 items-center justify-center rounded-full px-4 font-semibold transition-colors ${
                  label === "Contact"
                    ? "gap-2 bg-cyan-200 text-primary hover:bg-orange-200"
                    : "text-slate-200 hover:bg-white/10 hover:text-cyan-200"
                }`}
              >
                {label}
                {label === "Contact" && <span aria-hidden="true">↗</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
