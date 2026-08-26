export function CircuitVisual() {
  return (
    <div className="circuit-visual" aria-hidden="true">
      <div className="board-grid" />
      <svg viewBox="0 0 560 470" fill="none">
        <path className="trace trace-one" d="M45 74h105v72h88v68h76" />
        <path className="trace trace-two" d="M518 94h-90v78h-68v160h-92v76" />
        <path className="trace trace-three" d="M40 360h92v-82h118" />
        <path className="trace trace-four" d="M520 390h-76v-94h-56" />
        <circle cx="45" cy="74" r="7" className="node node-blue" />
        <circle cx="314" cy="214" r="7" className="node node-mint" />
        <circle cx="518" cy="94" r="7" className="node node-amber" />
        <circle cx="40" cy="360" r="7" className="node node-mint" />
        <circle cx="268" cy="408" r="7" className="node node-blue" />
      </svg>

      <div className="chip-card">
        <span className="chip-label">ELECSOC / BUILD_01</span>
        <div className="chip-body">
          <span>01</span>
          <div>
            <strong>Ideas in.</strong>
            <strong>Hardware out.</strong>
          </div>
        </div>
        <div className="pin-row">
          {Array.from({ length: 8 }).map((_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>

      <div className="signal-card signal-card-top">
        <span className="pulse" />
        <div>
          <small>WEEKLY</small>
          <strong>Robotics Project</strong>
        </div>
      </div>
      <div className="signal-card signal-card-bottom">
        <small>COMMUNITY BUS</small>
        <strong>400+ makers online</strong>
      </div>
    </div>
  );
}
