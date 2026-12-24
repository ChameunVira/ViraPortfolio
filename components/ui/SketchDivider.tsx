export function SketchDivider() {
  return <div role="separator" aria-hidden="true" className="sketch-divider" />;
}

/** Sketch divider constrained to the standard page width. */
export function SectionDivider() {
  return (
    <div className="page-container">
      <SketchDivider />
    </div>
  );
}
