import { notFound } from "next/navigation";

/** Unmatched URLs render the localized 404 inside the site layout. */
export default function CatchAll() {
  notFound();
}
