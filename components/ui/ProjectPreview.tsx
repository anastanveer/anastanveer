"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ParallaxMedia } from "@/components/motion";

export type ProjectScreen = { src: string; alt: string; label: string };

/** Only real portfolio screenshots. The browser frame is presentation, not a mock interface. */
export function ProjectPreview({ screens, title, tone = "sage", priority = false }: {
  screens: ProjectScreen[];
  title: string;
  tone?: "sage" | "blue" | "sand" | "ink";
  priority?: boolean;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className={`project-preview project-preview--${tone}`} data-project-preview>
      <div className="preview-toolbar">
        <span className="preview-dots" aria-hidden="true"><i /><i /><i /></span>
        <span>{title}</span>
        <span className="preview-index">{String(active + 1).padStart(2, "0")} / {String(screens.length).padStart(2, "0")}</span>
      </div>
      <div className="preview-screen">
        {screens.map((screen, index) => (
          <div key={screen.src} id={`${id}-screen-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} className="preview-panel">
            <ParallaxMedia className="preview-parallax" innerClassName="preview-parallax-inner" amount={12} zoom={1.015}>
              <Image src={screen.src} alt={screen.alt} width={1320} height={745} priority={priority && index === 0} sizes="(max-width: 767px) 92vw, 1100px" />
            </ParallaxMedia>
          </div>
        ))}
      </div>
      <div className="preview-tabs" role="tablist" aria-label={`${title} screenshots`}>
        {screens.map((screen, index) => (
          <button key={screen.src} id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls={`${id}-screen-${index}`} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => {
              const next = event.key === "ArrowRight" ? (index + 1) % screens.length : event.key === "ArrowLeft" ? (index - 1 + screens.length) % screens.length : event.key === "Home" ? 0 : event.key === "End" ? screens.length - 1 : null;
              if (next === null) return;
              event.preventDefault(); setActive(next);
              document.getElementById(`${id}-tab-${next}`)?.focus();
            }}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{screen.label}
          </button>
        ))}
      </div>
    </div>
  );
}
