export type MediaAspectRatio = "4:3" | "1:1" | "3:4";

export type PlaceholderTone = "ivory" | "rose" | "gold";

export type PageLayoutVariant = "single" | "feature" | "split" | "note-only";

export interface MemoryMediaItem {
  id: string;
  /** Optional local asset path; omitted when rendering a fictional placeholder frame. */
  localAssetPath?: string;
  /** Required descriptive alt text for screen readers and accessibility. */
  alt: string;
  caption?: string;
  aspectRatio: MediaAspectRatio;
  placeholderTone: PlaceholderTone;
}

export interface MemoryEntryData {
  id: string;
  chapterId: string;
  title: string;
  /** ISO 8601 date string (YYYY-MM-DD) for chronological sorting and metadata. */
  isoDate: string;
  dateLabel: string;
  locationLabel?: string;
  body: string;
  media?: MemoryMediaItem;
}

export interface BookPageData {
  id: string;
  chapterId: string;
  pageNumber: number;
  layout: PageLayoutVariant;
  entries: MemoryEntryData[];
}

export interface ChapterData {
  id: string;
  title: string;
  subtitle?: string;
  pages: BookPageData[];
}

export interface BookData {
  id: string;
  title: string;
  subtitle: string;
  editionLabel?: string;
  themeId: "midnight-petals";
  chapters: ChapterData[];
}
