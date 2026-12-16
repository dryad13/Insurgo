import { useEffect, useRef } from 'react';

const FS = `precision mediump float;
uniform vec2 uRes,uM;
uniform float uT,uG,uS;
uniform vec3 uA,uD;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){
  vec2 p=gl_FragCoord.xy/uS;
  vec2 d=p-uM;float r=length(d);vec2 dir=d/(r+.0001);
  float near=exp(-r*r/(2.*130.*130.));
  float rip=sin(r*.045-uT*2.6)*exp(-r*.008);
  vec2 q=p+dir*(near*10.+rip*4.);
  float g=mix(uG,uG*.48,clamp(near*1.4,0.,1.));
  vec2 c=floor(q/g)+.5;float dist=length(q-c*g);
  float drift=n(c*.12+vec2(uT*.08,uT*.05));
  float rad=1.1+drift+near*2.+max(rip,0.)*near*1.2;
  float dt=1.-smoothstep(rad-1.,rad,dist);
  float glow=exp(-dist*.35)*near*.18;
  float a=((.14+drift*.18+near*.75)*dt+glow+near*.09);
  vec3 col=mix(uD,uA,clamp(near*1.6+max(rip,0.)*near,0.,1.));
  gl_FragColor=vec4(col*a,a);
}`;

function canWebgl() {
  if (navigator.connection?.saveData) return false;
  try {
    const test = document.createElement('canvas');
    return Boolean(test.getContext('webgl'));
  } catch {
    return false;
  }
}

function hexRgb(value) {
  const hex = value.trim().replace('#', '');
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255,
  ];
}

function cssColor(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (raw.startsWith('#')) return hexRgb(raw);
  return fallback;
}

/**
 * Site-wide pointer-reactive lattice from the hero prototype.
 * WebGL with 2D fallback. No content masking — it sits behind the page.
 */
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const reduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.connection?.saveData === true;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const track = !reduced && !coarse;
    const lowEnd = (navigator.hardwareConcurrency || 4) <= 4;

    let stop = () => {};
    let usedIdle = false;
    let idleHandle = 0;

    function bindPointer(setMouse) {
      function onMove(event) {
        if (!track) return;
        const rect = canvas.getBoundingClientRect();
        setMouse(event.clientX - rect.left, event.clientY - rect.top);
      }
      function onLeave() {
        setMouse(-9999, -9999);
      }
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      return () => {
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
      };
    }

    function startCanvas(still = false) {
      const ctx = canvas.getContext('2d');
      if (!ctx) return () => {};
      const gap = still ? 36 : lowEnd ? 32 : 22;
      const dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1 : 1.5);
      let width = 0;
      let height = 0;
      let mx = -999;
      let my = -999;
      let cmx = -999;
      let cmy = -999;
      let run = false;
      let raf = 0;
      const t0 = performance.now();

      function size() {
        const nextW = Math.max(1, Math.round(window.innerWidth));
        const nextH = Math.max(1, Math.round(window.innerHeight));
        if (Math.abs(nextW - width) < 8 && Math.abs(nextH - height) < 8 && canvas.width) return;
        width = nextW;
        height = nextH;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function draw() {
        if (!width || !height) return;
        if (mx < -500) {
          cmx = mx;
          cmy = my;
        } else if (cmx < -500) {
          cmx = mx;
          cmy = my;
        } else {
          cmx += (mx - cmx) * 0.15;
          cmy += (my - cmy) * 0.15;
        }
        const t = reduced ? 3 : ((performance.now() - t0) / 1000) % 600;
        ctx.clearRect(0, 0, width, height);
        for (let x = gap / 2; x < width; x += gap) {
          for (let y = gap / 2; y < height; y += gap) {
            const dx = x - cmx;
            const dy = y - cmy;
            const dist = Math.hypot(dx, dy);
            const near = track ? Math.max(0, 1 - dist / 170) : 0;
            const rip = track ? Math.sin(dist * 0.045 - t * 2.6) * Math.exp(-dist * 0.008) : 0;
            const ox = near * (dx / (dist || 1)) * -6 + rip * 1.2 * (dx / (dist || 1));
            const oy = near * (dy / (dist || 1)) * -6 + rip * 1.2 * (dy / (dist || 1));
            ctx.globalAlpha = 0.16 + near * 0.8;
            ctx.fillStyle = near > 0.05 ? '#fb0c0c' : 'rgba(138, 143, 152, 0.7)';
            ctx.beginPath();
            ctx.arc(x + ox, y + oy, 1.2 + near * 1.8 + Math.max(rip, 0) * near, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        if (run && !reduced) raf = requestAnimationFrame(draw);
      }

      function play() {
        if (run) return;
        run = true;
        draw();
      }
      function halt() {
        run = false;
        cancelAnimationFrame(raf);
      }

      size();
      draw();
      if (!still && !reduced && !document.hidden) play();

      const unbind = still
        ? () => {}
        : bindPointer((x, y) => {
            mx = x;
            my = y;
          });
      const onResize = () => {
        size();
        draw();
      };
      const onVis = () => {
        if (still) return;
        if (document.hidden) halt();
        else play();
      };
      window.addEventListener('resize', onResize, { passive: true });
      if (!still) document.addEventListener('visibilitychange', onVis);
      return () => {
        halt();
        unbind();
        window.removeEventListener('resize', onResize);
        if (!still) document.removeEventListener('visibilitychange', onVis);
      };
    }

    function startShader() {
      const gl = canvas.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
      if (!gl) throw new Error('webgl');

      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error('shader');
        return shader;
      }

      const program = gl.createProgram();
      gl.attachShader(
        program,
        compile(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'),
      );
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, 'a');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const U = {};
      ['uRes', 'uM', 'uT', 'uA', 'uD', 'uG', 'uS'].forEach((key) => {
        U[key] = gl.getUniformLocation(program, key);
      });

      const dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1 : 1.5);
      const gap = lowEnd ? 28 : 20;
      let width = 1;
      let height = 1;
      let tm = { x: -9999, y: -9999 };
      let cm = { x: -9999, y: -9999 };
      let run = false;
      let raf = 0;
      const t0 = performance.now();
      let accent = [0.984, 0.047, 0.047];
      let dim = [0.604, 0.639, 0.698];

      function colors() {
        accent = cssColor('--accent', accent);
      }

      function size() {
        const nextW = Math.max(1, Math.round(window.innerWidth));
        const nextH = Math.max(1, Math.round(window.innerHeight));
        if (Math.abs(nextW - width) < 8 && Math.abs(nextH - height) < 8 && canvas.width) return;
        width = nextW;
        height = nextH;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }

      function draw() {
        if (tm.x < -500) {
          cm.x = tm.x;
          cm.y = tm.y;
        } else if (cm.x < -500) {
          cm.x = tm.x;
          cm.y = tm.y;
        } else {
          cm.x += (tm.x - cm.x) * 0.15;
          cm.y += (tm.y - cm.y) * 0.15;
        }
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(U.uRes, width, height);
        gl.uniform2f(U.uM, cm.x, height - cm.y);
        gl.uniform1f(U.uT, reduced ? 3 : ((performance.now() - t0) / 1000) % 600);
        gl.uniform1f(U.uG, gap);
        gl.uniform1f(U.uS, dpr);
        gl.uniform3f(U.uA, accent[0], accent[1], accent[2]);
        gl.uniform3f(U.uD, dim[0], dim[1], dim[2]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (run && !reduced) raf = requestAnimationFrame(draw);
      }

      function play() {
        if (run) return;
        run = true;
        draw();
      }
      function halt() {
        run = false;
        cancelAnimationFrame(raf);
      }

      gl.clearColor(0, 0, 0, 0);
      colors();
      size();
      if (!document.hidden) play();
      else draw();

      const unbind = bindPointer((x, y) => {
        tm.x = x;
        tm.y = y;
      });
      const onResize = () => {
        size();
        draw();
      };
      const onVis = () => {
        if (document.hidden) halt();
        else play();
      };
      const onLost = (event) => {
        event.preventDefault();
        halt();
      };
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('visibilitychange', onVis);
      canvas.addEventListener('webglcontextlost', onLost);
      return () => {
        halt();
        unbind();
        window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVis);
        canvas.removeEventListener('webglcontextlost', onLost);
      };
    }

    function boot() {
      const phone =
        coarse || window.matchMedia('(max-width: 768px)').matches;
      if (phone || reduced) {
        stop = startCanvas(true);
        return;
      }
      if (canWebgl()) {
        try {
          stop = startShader();
          return;
        } catch {
          return;
        }
      }
      stop = startCanvas();
    }

    usedIdle = typeof window.requestIdleCallback === 'function';
    idleHandle = usedIdle
      ? window.requestIdleCallback(boot, { timeout: 800 })
      : window.setTimeout(boot, 300);

    return () => {
      stop();
      if (usedIdle && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleHandle);
      } else {
        window.clearTimeout(idleHandle);
      }
    };
  }, []);

  return <canvas ref={ref} className="site-lattice" aria-hidden />;
}
