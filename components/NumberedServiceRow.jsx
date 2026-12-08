"use client";

import { useState } from "react";
import { ArrowRightIcon } from "./icons";

// A single [01]/[02]/[03] row for the redesigned Services section — expands
// on tap (click toggles `open`, works on touch) and also previews open on
// mouse hover via `group-hover` (desktop), without the two mechanisms
// fighting: both end states resolve to the same open classes.
export default function NumberedServiceRow({ number, title, description, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="group border-b border-ivory/15">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-6 text-left sm:py-8"
      >
        <span className="flex items-baseline gap-4 sm:gap-6">
          <span className="font-body text-sm font-semibold text-brass">[{number}]</span>
          <span className="font-body text-xl font-extrabold text-ivory transition-colors group-hover:text-brass sm:text-2xl">
            {title}
          </span>
        </span>
        <span
          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-all duration-300 ${
            open ? "rotate-45 border-brass text-brass" : ""
          } group-hover:rotate-45 group-hover:border-brass group-hover:text-brass`}
        >
          <ArrowRightIcon className="h-4 w-4 -rotate-45" />
        </span>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        } group-hover:grid-rows-[1fr] group-hover:opacity-100`}
      >
        <div className="overflow-hidden">
          <p className="max-w-xl pb-6 pl-[3.25rem] text-sm leading-relaxed text-ivory/60 sm:pb-8 sm:pl-[4.25rem] sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
