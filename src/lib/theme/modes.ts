export type LogbookThemeId = "midnight-petals";

export type LogbookModeId = "midnight" | "petals";

export type LogbookAct = "entrance" | "reading";

export interface LogbookThemeDefinition {
  id: LogbookThemeId;
  label: string;
  modes: readonly LogbookModeId[];
  defaultEntranceMode: LogbookModeId;
  defaultReadingMode: LogbookModeId;
}

export const DEFAULT_LOGBOOK_THEME_ID: LogbookThemeId = "midnight-petals";

export const MIDNIGHT_PETALS_THEME: LogbookThemeDefinition = {
  id: "midnight-petals",
  label: "Midnight & Petals",
  modes: ["midnight", "petals"],
  defaultEntranceMode: "midnight",
  defaultReadingMode: "petals",
};

export function isLogbookMode(value: string): value is LogbookModeId {
  return value === "midnight" || value === "petals";
}

export function getDefaultModeForAct(act: LogbookAct): LogbookModeId {
  return act === "entrance"
    ? MIDNIGHT_PETALS_THEME.defaultEntranceMode
    : MIDNIGHT_PETALS_THEME.defaultReadingMode;
}

/**
 * Returns HTML data attributes for scoping a container to a specific
 * Midnight & Petals visual mode without global state or React providers.
 */
export function getThemeModeAttributes(
  mode: LogbookModeId,
  themeId: LogbookThemeId = DEFAULT_LOGBOOK_THEME_ID,
): {
  "data-logbook-theme": LogbookThemeId;
  "data-logbook-mode": LogbookModeId;
} {
  return {
    "data-logbook-theme": themeId,
    "data-logbook-mode": mode,
  };
}
