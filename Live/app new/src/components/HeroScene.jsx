import { useEffect, useRef, useState } from 'react';

const CHIP = {
  cafe: 'Cafe',
  retail: 'Retail shop',
  repair: 'Repair shop',
};

const SCENES = {
  cafe: {
    nodes: [
      { key: 'POS', metric: '$11.50', detail: 'Oat latte ×2 · Ticket #1042' },
      { key: 'Inventory', metric: 'Oat milk 9 → 7', detail: 'cartons on hand' },
      { key: 'Reorder', metric: 'Low stock', detail: 'Oat milk · about 2 days left', warn: true },
      { key: 'Customers', metric: 'Maria R.', detail: '5th visit · loyalty +1' },
      { key: 'Dashboard', metric: '$1,284', detail: 'sales today', spark: [4, 9, 7, 13, 12, 18, 22] },
    ],
  },
  retail: {
    nodes: [
      { key: 'POS', metric: '$47.97', detail: 'Work gloves ×3 · Sale #2210' },
      { key: 'Inventory', metric: 'Gloves (M) 14 → 11', detail: 'units on hand' },
      { key: 'Reorder', metric: 'Low stock', detail: 'Gloves (M) · 3 left', warn: true },
      { key: 'Customers', metric: 'James T.', detail: 'Contractor account · 12th order' },
      { key: 'Dashboard', metric: '$2,310', detail: 'sales today', spark: [6, 8, 12, 10, 16, 19, 24] },
    ],
  },
  repair: {
    nodes: [
      { key: 'Intake', metric: '$129.00', detail: 'Screen repair · Ticket #88' },
      { key: 'Parts', metric: 'Screens 4 → 3', detail: 'parts on hand' },
      { key: 'Reorder', metric: 'Low stock', detail: 'Phone screens · 3 left', warn: true },
      { key: 'Customers', metric: 'D. Patel', detail: 'Ticket #88 · text sent: ready' },
      { key: 'Dashboard', metric: '$1,046', detail: 'revenue today', spark: [3, 6, 8, 7, 12, 15, 17] },
    ],
  },
};

const LAST = 4;

function sparkPath(pts) {
  const max = Math.max(...pts);
  const w = 100 / (pts.length - 1);
  return pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * w).toFixed(1)} ${(28 - (p / max) * 26).toFixed(1)}`)
    .join(' ');
}

function prefersReduced() {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    navigator.connection?.saveData === true
  );
}

export default function HeroScene() {
  const stageRef = useRef(null);
  const sceneRef = useRef(null);
  const [industry, setIndustry] = useState('cafe');
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const reducedRef = useRef(true);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);
  const stepRef = useRef(0);
  const timerRef = useRef(0);
  const tickRef = useRef(() => {});
  const scene = SCENES[industry];

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    const reduced = prefersReduced();
    reducedRef.current = reduced;
    setReduceMotion(reduced);
    if (reduced) {
      setPaused(true);
      setStep(LAST);
      return undefined;
    }

    function clear() {
      window.clearTimeout(timerRef.current);
    }

    function schedule(fn, ms) {
      clear();
      timerRef.current = window.setTimeout(fn, ms);
    }

    function tick() {
      clear();
      if (pausedRef.current || !visibleRef.current || document.hidden) return;
      const current = stepRef.current;
      if (current >= LAST) {
        schedule(() => {
          setStep(-1);
          schedule(tick, 700);
        }, 2600);
        return;
      }
      const next = current + 1;
      setStep(next);
      schedule(tick, next === 0 ? 1100 : 1250);
    }

    tickRef.current = tick;
    if (pausedRef.current) {
      setStep(0);
    } else {
      setStep(-1);
      schedule(tick, 500);
    }

    function onVis() {
      if (document.hidden) clear();
      else tick();
    }

    const node = sceneRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting);
        if (visibleRef.current) tick();
        else clear();
      },
      { threshold: 0.2 },
    );
    if (node) io.observe(node);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      clear();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [industry]);

  useEffect(() => {
    const stage = stageRef.current;
    const sceneEl = sceneRef.current;
    if (!stage || !sceneEl || prefersReduced()) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    function onMove(event) {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      sceneEl.style.transform = `rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
    }
    function onLeave() {
      sceneEl.style.transform = '';
    }
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      sceneEl.style.transform = '';
    };
  }, []);

  function chooseIndustry(id) {
    if (id === industry) return;
    setSwapping(true);
    window.setTimeout(() => {
      setIndustry(id);
      setSwapping(false);
    }, 200);
  }

  function togglePause() {
    if (prefersReduced()) return;
    setPaused((current) => {
      const next = !current;
      pausedRef.current = next;
      if (next) window.clearTimeout(timerRef.current);
      else {
        if (stepRef.current >= LAST) setStep(-1);
        tickRef.current();
      }
      return next;
    });
  }

  const progress = Math.max(0, step) / LAST;

  return (
    <div className="hero-demo">
      <div className="hero-tabs" role="group" aria-label="Choose a business type">
        <span className="hero-tabs-lbl mono">See it for a:</span>
        {Object.keys(SCENES).map((id) => (
          <button
            key={id}
            type="button"
            className={`hero-chip${industry === id ? ' is-active' : ''}`}
            aria-pressed={industry === id}
            onClick={() => chooseIndustry(id)}
          >
            {CHIP[id]}
          </button>
        ))}
      </div>

      <div ref={stageRef} className="hero-stage">
        <div
          ref={sceneRef}
          className="hero-scene"
          aria-label="Sample sale moving through a connected system"
        >
          <div className="hero-scene-bar">
            <div className="hero-dots" aria-hidden>
              <i />
              <i />
              <i />
            </div>
            <span className="mono">One sale, one connected system</span>
            <span className="pill pill-dot">Sample data</span>
          </div>

          <p className="sr-only" id="hero-scene-desc">
            Animated example: a sale is rung up at the counter, stock levels update, a low-stock
            item is flagged for reorder, the customer record updates, and the owner dashboard
            reflects it in real time. All figures are sample data.
          </p>

          <div className={`hero-flow${swapping ? ' is-swap' : ''}`} aria-hidden="true">
            <div className="hero-rail" style={{ '--prog': String(progress) }}>
              <div className="hero-rail-fill" />
            </div>
            {scene.nodes.map((node, i) => {
              const on = step < 0 ? false : i <= step;
              const current = i === step;
              const hold = step < 0 && i === 0;
              return (
                <article
                  key={node.key}
                  className={`hero-node${on ? ' is-on' : ''}${current ? ' is-cur' : ''}${hold ? ' is-hold' : ''}${node.warn ? ' is-warn' : ''}`}
                >
                  <p className="hero-node-k mono">{node.key}</p>
                  <p className="hero-node-m">{node.metric}</p>
                  <p className="hero-node-s">{node.detail}</p>
                  {node.spark && (
                    <svg className="hero-spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden>
                      <path pathLength="1" d={sparkPath(node.spark)} />
                    </svg>
                  )}
                </article>
              );
            })}
          </div>

          <div className="hero-steps" aria-hidden>
            {scene.nodes.map((node, i) => (
              <i key={node.key} className={i === Math.max(step, 0) ? 'is-on' : ''} />
            ))}
          </div>

          <div className="hero-scene-ctrl">
            <span className="mono" aria-live="polite">
              Step {Math.max(step, 0) + 1} of {LAST + 1}
            </span>
            <button
              type="button"
              className="hero-pause"
              aria-pressed={paused}
              onClick={togglePause}
              disabled={reduceMotion}
            >
              {paused ? 'Play animation' : 'Pause animation'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
