export function SketchDivider() {
  return <div role="separator" aria-hidden="true" className="sketch-divider" />;
}

export function SectionDivider() {
  return (
    <div className="page-container">
      <SketchDivider />
    </div>
  );
}
