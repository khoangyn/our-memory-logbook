import type { BookData } from "@/types";

export interface BookValidationResult {
  valid: boolean;
  errors: string[];
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const REMOTE_URL_RE = /^https?:\/\//i;

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

/**
 * Validates structural integrity, ID uniqueness, chapter/page references,
 * sequential page numbering, ISO date formatting, and media safety.
 */
export function validateBookData(book: BookData): BookValidationResult {
  const errors: string[] = [];
  const chapterIds = new Set<string>();
  const pageIds = new Set<string>();
  const entryIds = new Set<string>();
  const mediaIds = new Set<string>();

  if (!book.id.trim()) errors.push("Book id must not be empty.");
  if (!book.title.trim()) errors.push("Book title must not be empty.");

  let expectedPageNumber = 1;

  for (const chapter of book.chapters) {
    if (!chapter.id.trim()) {
      errors.push("Chapter id must not be empty.");
    } else if (chapterIds.has(chapter.id)) {
      errors.push(`Duplicate chapter id: ${chapter.id}`);
    } else {
      chapterIds.add(chapter.id);
    }

    for (const page of chapter.pages) {
      if (!page.id.trim()) {
        errors.push(`Page in chapter ${chapter.id} has an empty id.`);
      } else if (pageIds.has(page.id)) {
        errors.push(`Duplicate page id: ${page.id}`);
      } else {
        pageIds.add(page.id);
      }

      if (page.chapterId !== chapter.id) {
        errors.push(
          `Page ${page.id} chapterId (${page.chapterId}) does not match parent chapter (${chapter.id}).`,
        );
      }

      if (page.pageNumber !== expectedPageNumber) {
        errors.push(
          `Page ${page.id} has pageNumber ${page.pageNumber}; expected ${expectedPageNumber}.`,
        );
      }
      expectedPageNumber += 1;

      for (const entry of page.entries) {
        if (!entry.id.trim()) {
          errors.push(`Entry on page ${page.id} has an empty id.`);
        } else if (entryIds.has(entry.id)) {
          errors.push(`Duplicate entry id: ${entry.id}`);
        } else {
          entryIds.add(entry.id);
        }

        if (entry.chapterId !== chapter.id) {
          errors.push(
            `Entry ${entry.id} chapterId (${entry.chapterId}) does not match parent chapter (${chapter.id}).`,
          );
        }

        if (!isValidIsoDate(entry.isoDate)) {
          errors.push(
            `Entry ${entry.id} has invalid isoDate (${entry.isoDate}); expected a valid YYYY-MM-DD date.`,
          );
        }

        if (entry.media) {
          if (!entry.media.id.trim()) {
            errors.push(`Media on entry ${entry.id} has an empty id.`);
          } else if (mediaIds.has(entry.media.id)) {
            errors.push(`Duplicate media id: ${entry.media.id}`);
          } else {
            mediaIds.add(entry.media.id);
          }

          if (!entry.media.alt.trim()) {
            errors.push(`Media ${entry.media.id} must have non-empty alt text.`);
          }

          if (
            entry.media.localAssetPath &&
            REMOTE_URL_RE.test(entry.media.localAssetPath)
          ) {
            errors.push(
              `Media ${entry.media.id} localAssetPath must not use a remote URL.`,
            );
          }
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
