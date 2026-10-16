"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ChapterNav.module.css";

type Chapter = { id: string; title: string };

type ChapterNavProps = {
  chapters: readonly Chapter[];
  label: string;
};

/**
 * Chapter index: lets readers jump anywhere without relying on scroll
 * position. Highlights the current chapter with IntersectionObserver
 * (no scroll listeners). Plain anchor links work without JavaScript.
 */
export function ChapterNav({ chapters, label }: ChapterNavProps) {
  const [activeId, setActiveId] = useState(chapters[0]?.id);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const elements = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [chapters]);

  const activeIndex = Math.max(0, chapters.findIndex((chapter) => chapter.id === activeId));
  const closeMobile = () => detailsRef.current?.removeAttribute("open");

  const list = (
    <ol className={styles.list}>
      {chapters.map((chapter, index) => (
        <li key={chapter.id}>
          <a
            href={`#${chapter.id}`}
            className={styles.link}
            aria-current={chapter.id === activeId ? "location" : undefined}
            onClick={closeMobile}
          >
            <span className={styles.index} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{chapter.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label={label} className={styles.nav}>
      <details ref={detailsRef} className={styles.mobile}>
        <summary className={styles.summary}>
          <span className={styles.summaryCount}>
            {activeIndex + 1}/{chapters.length}
          </span>
          <span className={styles.summaryTitle}>{chapters[activeIndex]?.title}</span>
          <span className="visually-hidden"> — {label}</span>
        </summary>
        {list}
      </details>
      <div className={styles.desktop}>
        <p className={styles.heading}>{label}</p>
        {list}
      </div>
    </nav>
  );
}
