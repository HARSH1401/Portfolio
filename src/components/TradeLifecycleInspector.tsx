import { useRef, useState } from 'react';
import { LIFECYCLE_STAGES } from '../data/portfolioData';
import { getNextTabIndex } from '../utils/tabNavigation';

export function TradeLifecycleInspector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeStage = LIFECYCLE_STAGES[activeIndex];

  return (
    <aside className="inspector-card" aria-label="Interactive Post-Trade Lifecycle Inspector">
      <div className="inspector-header">
        <div className="inspector-title-group">
          <span className="inspector-kicker">Interactive Domain Blueprint</span>
          <span className="inspector-heading">Post-Trade Lifecycle Inspector</span>
        </div>
        <span className="inspector-pill">{activeStage.status}</span>
      </div>

      <div className="stage-tablist" role="tablist" aria-label="Post-trade lifecycle stages">
        {LIFECYCLE_STAGES.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={stage.code}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`stage-tab-${stage.step}`}
              aria-selected={isSelected}
              aria-controls="lifecycle-stage-panel"
              tabIndex={isSelected ? 0 : -1}
              className="stage-tab"
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(event) => {
                const next = getNextTabIndex(event, idx, LIFECYCLE_STAGES.length);
                if (next !== null) {
                  setActiveIndex(next);
                  tabRefs.current[next]?.focus();
                }
              }}
            >
              <span className="stage-step">{stage.step}</span>
              <span className="stage-code">{stage.code}</span>
            </button>
          );
        })}
      </div>

      <div
        id="lifecycle-stage-panel"
        role="tabpanel"
        aria-labelledby={`stage-tab-${activeStage.step}`}
        className="inspector-body"
      >
        <div className="inspector-stage-top">
          <h2 className="inspector-stage-title">{activeStage.title}</h2>
          <span className="inspector-gain">{activeStage.latencyOrGain}</span>
        </div>

        <p className="inspector-system">{activeStage.system}</p>
        <p className="inspector-desc">{activeStage.summary}</p>

        <div className="telemetry-grid">
          {activeStage.telemetry.map((item) => (
            <div key={item.key} className="telemetry-cell">
              <span className="telemetry-key">{item.key}</span>
              <span
                className={`telemetry-val${
                  item.tone === 'signal'
                    ? ' is-signal'
                    : item.tone === 'primary'
                      ? ' is-primary'
                      : ''
                }`}
              >
                {item.val}
              </span>
            </div>
          ))}
        </div>

        <div className="inspector-tags" aria-label="Stage technologies">
          {activeStage.stack.map((tech) => (
            <span key={tech} className="inspector-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
