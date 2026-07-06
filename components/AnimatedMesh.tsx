// Floating gradient orbs — pure CSS, no JS. Adds depth behind heroes.
export default function AnimatedMesh() {
  return (
    <div className="mesh-bg" aria-hidden="true">
      <span className="mesh-orb mesh-orb-a" />
      <span className="mesh-orb mesh-orb-b" />
      <span className="mesh-orb mesh-orb-c" />
    </div>
  );
}
