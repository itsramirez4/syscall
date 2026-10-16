"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { format } from "@/lib/i18n/format";
import styles from "./FilteredList.module.css";

export type FilterGroup = {
  id: string;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
};

export type FilterableItem = {
  id: string;
  /** Value of each filter group for this item, e.g. { category: "redes" }. */
  facets: Record<string, string>;
  /** Server-rendered card. */
  content: ReactNode;
};

type FilteredListProps = {
  groups: readonly FilterGroup[];
  items: readonly FilterableItem[];
  labels: { all: string; results: string; noResults: string };
  listClassName?: string;
};

const subscribe = () => () => {};

/**
 * Client-side faceted filtering over server-rendered items.
 * Without JavaScript every item is listed and the filter bar is not shown,
 * so there are never buttons that do nothing.
 */
export function FilteredList({ groups, items, labels, listClassName }: FilteredListProps) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const [active, setActive] = useState<Record<string, string | null>>({});
  const usefulGroups = groups.filter((group) => group.options.length > 1);

  const visible = items.filter((item) =>
    Object.entries(active).every(([groupId, value]) => value === null || item.facets[groupId] === value),
  );

  return (
    <div className={styles.wrapper}>
      {hydrated && usefulGroups.length > 0 ? (
        <div className={styles.filters}>
          {usefulGroups.map((group) => (
            <div key={group.id} role="group" aria-label={group.label} className={styles.group}>
              <span className={styles.groupLabel} aria-hidden="true">
                {group.label}
              </span>
              {[{ value: null, label: labels.all }, ...group.options].map((option) => {
                const pressed = (active[group.id] ?? null) === option.value;
                return (
                  <button
                    key={option.value ?? "__all"}
                    type="button"
                    className={styles.chip}
                    aria-pressed={pressed}
                    onClick={() => setActive((current) => ({ ...current, [group.id]: option.value }))}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          ))}
          <p className={styles.count} aria-live="polite">
            {format(labels.results, { n: visible.length })}
          </p>
        </div>
      ) : null}

      {visible.length > 0 ? (
        <ul className={listClassName}>
          {visible.map((item) => (
            <li key={item.id}>{item.content}</li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>{labels.noResults}</p>
      )}
    </div>
  );
}
