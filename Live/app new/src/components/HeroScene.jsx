import { useEffect, useRef, useState } from 'react';

/* Made-up examples of a First Build, week by week. Not client results. */
const CHIP = {
  orders: 'Order chaos',
  questions: 'Customer questions',
  backlog: 'Startup backlog',
};

const SCENES = {
  orders: {
    nodes: [
      { key: 'Week 1', metric: 'We listen', detail: 'Orders arrive by WhatsApp, email, and phone' },
      { key: 'Week 2', metric: 'First demo', detail: 'One shared list for every order' },
      { key: 'Week 4', metric: 'Team tries it', detail: 'The old spreadsheet runs alongside' },
      { key: 'Week 6', metric: 'Live', detail: 'Order confirmations send themselves' },
      { key: 'After', metric: 'Next fix', detail: 'A daily summary for the owner' },
    ],
  },
  questions: {
    nodes: [
      { key: 'Week 1', metric: 'We listen', detail: 'The same 20 questions, every day' },
      { key: 'Week 2', metric: 'First demo', detail: 'An AI assistant drafts the answers' },
      { key: 'Week 4', metric: 'Team tries it', detail: 'Staff approve each reply first' },
      { key: 'Week 6', metric: 'Live', detail: 'Routine questions answered on their own' },
      { key: 'After', metric: 'Next fix', detail: 'Hard questions go straight to a person' },
    ],
  },
  backlog: {
    nodes: [
      { key: 'Week 1', metric: 'Joined Slack', detail: 'An admin tool stuck in the backlog' },
      { key: 'Week 2', metric: 'First demo', detail: 'A working version to click through' },
      { key: 'Week 4', metric: 'Team tries it', detail: 'Support uses it on real tickets' },
      { key: 'Week 6', metric: 'Shipped', detail: 'Your developers stay on the product' },
      { key: 'After', metric: 'Next item', detail: 'Picked from your list each week' },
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
  const [industry, setIndustry] = useState('orders');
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
      <div className="hero-tabs" role="group" aria-label="Choose an example">
        <span className="hero-tabs-lbl mono">See an example:</span>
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
          aria-label="Example of a first build, week by week"
        >
          <div className="hero-scene-bar">
            <div className="hero-dots" aria-hidden>
              <i />
              <i />
              <i />
            </div>
            <span className="mono">Your first build, week by week</span>
            <span className="pill pill-dot">Example</span>
          </div>

          <p className="sr-only" id="hero-scene-desc">
            Animated example: in week 1 we listen to how the team works, in week 2 you see a
            first demo, by week 4 the team tries it, by week 6 it is live, and after that we pick
            the next fix. Made-up example, not a client result.
          </p>

          <div className={`hero-flow${swapping ? ' is-swap' : ''}`} aria-hidden="true">
            <div className="hero-rail" style={{ '--prog': String(progress) }}>
              <div className="hero-rail-fill" />
            </div>
            {scene.nodes.map((node, i) => {
              const on = step < 0 ? false : i <= step;
              const current = i === step;
              return (
                <article
                  key={node.key}
                  className={`hero-node${on ? ' is-on' : ''}${current ? ' is-cur' : ''}${node.warn ? ' is-warn' : ''}`}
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
