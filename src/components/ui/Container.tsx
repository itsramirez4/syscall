import type { ReactNode } from "react";
import styles from "./Container.module.css";

type ContainerProps = {
  children: ReactNode;
  width?: "default" | "wide" | "prose";
  className?: string;
};

export function Container({ children, width = "default", className }: ContainerProps) {
  return (
    <div className={[styles.container, styles[width], className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
