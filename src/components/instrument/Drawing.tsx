import { DRAWINGS, type DrawingId } from './drawings';

/** One of the home page drawings, as inline SVG so the animation classes in instrument.css reach it. */
export default function Drawing({ id }: { id: DrawingId }) {
  const d = DRAWINGS[id];
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={d.viewBox}
      className={d.className || undefined}
      role="img"
      aria-label={d.label}
      dangerouslySetInnerHTML={{ __html: d.inner }}
    />
  );
}
