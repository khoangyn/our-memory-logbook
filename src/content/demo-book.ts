import type { BookData } from "@/types";

export const DEMO_MEMORY_BOOK = {
  id: "book-demo-01",
  title: "The Lantern & The Pressed Leaf",
  subtitle: "Fictional keepsake notes from quiet seasons.",
  editionLabel: "Sample Edition • Vol. I",
  themeId: "midnight-petals",
  chapters: [
    {
      id: "ch-01",
      title: "Autumn Postcards",
      subtitle: "Early evenings, warm tea, and paper margins",
      pages: [
        {
          id: "pg-01",
          chapterId: "ch-01",
          pageNumber: 1,
          layout: "feature",
          entries: [
            {
              id: "entry-01",
              chapterId: "ch-01",
              title: "The Bookshop Corner",
              isoDate: "2024-10-14",
              dateLabel: "October 14 • Chapter One",
              locationLabel: "Old Quarter",
              body: "Rain tapped lightly against the tall window while we sorted through a crate of forgotten paperbacks and tucked a dried maple leaf inside the back cover.",
              media: {
                id: "media-01",
                alt: "Fictional Polaroid placeholder showing a warm autumn bookshop window in 4:3 framing.",
                caption: "A quiet corner table out of the rain.",
                aspectRatio: "4:3",
                placeholderTone: "gold",
              },
            },
          ],
        },
        {
          id: "pg-02",
          chapterId: "ch-01",
          pageNumber: 2,
          layout: "split",
          entries: [
            {
              id: "entry-02",
              chapterId: "ch-01",
              title: "Lantern Walk",
              isoDate: "2024-10-28",
              dateLabel: "October 28 • Chapter One",
              locationLabel: "Canal Footbridge",
              body: "Amber reflections stretched across the water as the evening mist settled in. We lingered on the wooden steps until the last bell chimed.",
              media: {
                id: "media-02",
                alt: "Fictional Polaroid placeholder showing lantern reflections on calm water in 1:1 framing.",
                caption: "Evening light along the canal.",
                aspectRatio: "1:1",
                placeholderTone: "rose",
              },
            },
          ],
        },
        {
          id: "pg-03",
          chapterId: "ch-01",
          pageNumber: 3,
          layout: "note-only",
          entries: [
            {
              id: "entry-03",
              chapterId: "ch-01",
              title: "Margin Note: Cinnamon & Ink",
              isoDate: "2024-11-03",
              dateLabel: "November 3 • Chapter One",
              body: "Some days are meant to be remembered not by grand milestones, but by the warmth of a ceramic mug and an unhurried conversation.",
            },
          ],
        },
      ],
    },
    {
      id: "ch-02",
      title: "Quiet Mornings",
      subtitle: "Slow Sundays and winter greenhouse sketches",
      pages: [
        {
          id: "pg-04",
          chapterId: "ch-02",
          pageNumber: 4,
          layout: "single",
          entries: [
            {
              id: "entry-04",
              chapterId: "ch-02",
              title: "Botanical Conservatory",
              isoDate: "2025-01-19",
              dateLabel: "January 19 • Chapter Two",
              locationLabel: "Glasshouse Pavilion",
              body: "Inside the conservatory, condensation softened every glass pane while pale camellias bloomed quietly against the winter chill outside.",
              media: {
                id: "media-03",
                alt: "Fictional Polaroid placeholder showing winter conservatory blooms in 3:4 portrait framing.",
                caption: "Camellias under frosted glass.",
                aspectRatio: "3:4",
                placeholderTone: "ivory",
              },
            },
          ],
        },
        {
          id: "pg-05",
          chapterId: "ch-02",
          pageNumber: 5,
          layout: "note-only",
          entries: [
            {
              id: "entry-05",
              chapterId: "ch-02",
              title: "Endpaper Sketch",
              isoDate: "2025-02-02",
              dateLabel: "February 2 • Chapter Two",
              body: "We left the final page blank on purpose—space reserved for the next small adventure worth writing down.",
            },
          ],
        },
      ],
    },
  ],
} satisfies BookData;
