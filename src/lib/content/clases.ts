import { locales, type Locale } from "@/config/locales";
import { buildPath } from "@/config/routes";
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

export function coursePath(locale: Locale, courseSlug: string, lessonSlug?: string): string {
  return lessonSlug
    ? buildPath(locale, "clases", courseSlug, lessonSlug)
    : buildPath(locale, "clases", courseSlug);
}

export function countLessons(translation: CourseTranslation): number {
  return flattenLessons(translation).length;
}
