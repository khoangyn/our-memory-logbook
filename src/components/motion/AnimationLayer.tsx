export interface AnimationLayerProps {
  /** Whether subtle ambient glow drift is active. */
  active?: boolean;
}

/**
 * Non-blocking atmospheric overlay for the entrance stage.
 * Owns ambient light, vignette, and subtle archive grain only.
 */
export function AnimationLayer({ active = true }: AnimationLayerProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {active ? (
        <div className="logbook-ambient-glow absolute inset-0" />
      ) : null}
      <div className="logbook-vignette absolute inset-0" />
      <div className="logbook-grain absolute inset-0" />
    </div>
  );
}
