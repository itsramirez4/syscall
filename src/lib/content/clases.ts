import { locales, type Locale } from "@/config/locales";
import { buildPath, isRouteAvailable } from "@/config/routes";
import { courses as registeredCourses } from "@/content/clases";
import { withoutEditorialNotes } from "./editorial";
import { assertUniqueEntries } from "./registry";
import type { Course, CourseTranslation, Lesson } from "./schema";
import { isPreviewEnabled, isVisible } from "./visibility";

assertUniqueEntries("clases", registeredCourses);

export type CourseEntry = {
  course: Course;
  locale: Locale;
  translation: CourseTranslation;
};

export type LessonEntry = CourseEntry & {
  lesson: Lesson;
  moduleIndex: number;
  index: number;
  total: number;
  previous?: Lesson;
  next?: Lesson;
};

export function getCourses(
  locale: Locale,
  preview = isPreviewEnabled(),
  source: readonly Course[] = registeredCourses,
): CourseEntry[] {
  return source.flatMap((original) => {
    const course = preview ? original : withoutEditorialNotes(original);
    const translation = course.translations[locale];
    return translation && isVisible(translation.status, preview) ? [{ course, locale, translation }] : [];
  });
}

export function getCourseBySlug(
  locale: Locale,
  slug: string,
  preview = isPreviewEnabled(),
  source: readonly Course[] = registeredCourses,
): CourseEntry | undefined {
  return getCourses(locale, preview, source).find((entry) => entry.translation.slug === slug);
}

export function flattenLessons(translation: CourseTranslation): Array<{ lesson: Lesson; moduleIndex: number }> {
  return translation.modules.flatMap((module, moduleIndex) =>
    module.lessons.map((lesson) => ({ lesson, moduleIndex })),
  );
}

export function getLesson(
  locale: Locale,
  courseSlug: string,
  lessonSlug: string,
  preview = isPreviewEnabled(),
  source: readonly Course[] = registeredCourses,
): LessonEntry | undefined {
  const entry = getCourseBySlug(locale, courseSlug, preview, source);
  if (!entry) return undefined;
  const lessons = flattenLessons(entry.translation);
  const index = lessons.findIndex((item) => item.lesson.slug === lessonSlug);
  if (index === -1) return undefined;
  return {
    ...entry,
    lesson: lessons[index].lesson,
    moduleIndex: lessons[index].moduleIndex,
    index,
    total: lessons.length,
    previous: lessons[index - 1]?.lesson,
    next: lessons[index + 1]?.lesson,
  };
}

export function getCourseLocales(course: Course, preview = isPreviewEnabled()): Locale[] {
  return locales.filter((locale) => {
    const translation = course.translations[locale];
    return translation !== undefined && isVisible(translation.status, preview);
  });
}

/**
 * Static params for the course routes. The same list goes to every locale on
 * purpose: when generateStaticParams returns [] for one locale, Next passes
 * the bare { locale } through and drops the whole route from the build.
 * Pages of a locale without the course end in notFound().
 */
export function courseStaticParams(): Array<{ curso: string }> {
  const slugs = new Set(locales.filter((locale) => isRouteAvailable(locale, "clases")).flatMap((locale) => getCourses(locale).map((entry) => entry.translation.slug)));
  return [...slugs].map((curso) => ({ curso }));
}

export function lessonStaticParams(): Array<{ curso: string; leccion: string }> {
  const pairs = new Set(
    locales
      .filter((locale) => isRouteAvailable(locale, "clases"))
      .flatMap((locale) =>
        getCourses(locale).flatMap((entry) => flattenLessons(entry.translation).map((item) => `${entry.translation.slug}/${item.lesson.slug}`)),
      ),
  );
  return [...pairs].map((pair) => {
    const [curso, leccion] = pair.split("/");
    return { curso, leccion };
  });
}

export function coursePath(locale: Locale, courseSlug: string, lessonSlug?: string): string {
  return lessonSlug
    ? buildPath(locale, "clases", courseSlug, lessonSlug)
    : buildPath(locale, "clases", courseSlug);
}

export function countLessons(translation: CourseTranslation): number {
  return flattenLessons(translation).length;
}
