// Neptune, a ringed planet, a tree of stars, a ball of light, and the small moving project pictures.
// Each one follows an empty box in the page (#neptune, #nebula, #galaxy, #tree, #uranus, #aurora, #orb).
(function () {
  const $ = id => document.getElementById(id), TAU = Math.PI * 2;
  let time = 0, spin = 0, push = 0;

  // ---------- Project pictures (plain 2D canvas, 480 x 300) ----------
  const B = '#6f9dff', D = '#1d2a4d', W = '#ffffff', G = '#5d6675';
  const font = (c, s) => { c.font = s + 'px "Geist Mono", ui-monospace, monospace'; };
  const ART = {
    tune(c, t) { // the real test result: 0 of 18 before, 11 of 18 after
      const n = Math.min(11, Math.floor((t % 6) * 4));
      [['BEFORE', 0], ['AFTER', n]].forEach(([label, on], k) => {
        const x0 = 40 + k * 212; font(c, 19); c.fillStyle = k ? W : '#98a1b1'; c.fillText(label, x0, 52);
        for (let i = 0; i < 18; i++) {
          const x = x0 + (i % 6) * 32, y = 78 + Math.floor(i / 6) * 32;
          if (i < on) { c.fillStyle = B; c.fillRect(x, y, 24, 24); } else { c.strokeStyle = '#3a4252'; c.strokeRect(x + .5, y + .5, 23, 23); }
        }
        font(c, 40); c.fillStyle = k ? W : '#98a1b1'; c.fillText(on + '/18', x0, 236);
      });
    },
    llm(c, t) { // each word looks only at the words before it
      const n = 14, s = 18, x0 = 114, y0 = 24, row = Math.floor(t * 3) % n;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        if (x > y) { c.fillStyle = '#0d111b'; c.fillRect(x0 + x * s, y0 + y * s, s - 2, s - 2); continue; }
        const a = .16 + .84 * Math.pow(.5 + .5 * Math.sin(x * 2.1 + y * 1.3 + x * y * .6 + t * .7), 3);
        c.fillStyle = y === row ? `rgba(255,255,255,${a})` : `rgba(111,157,255,${a})`; c.fillRect(x0 + x * s, y0 + y * s, s - 2, s - 2);
      }
    },
    box(c, t) { // requests pass by, the failed one stays marked
      c.lineWidth = 1;
      for (let r = 0; r < 8; r++) {
        const y = 34 + r * 31; c.fillStyle = '#121723'; c.fillRect(24, y, 432, 1);
        for (let i = 0; i < 5; i++) {
          const w = 30 + ((r * 37 + i * 53) % 60), x = 480 - ((t * 46 + r * 71 + i * 128) % 640), bad = r === 4 && i === 2;
          const a = Math.max(24, x), b = Math.min(456, x + w); if (b <= a) continue;
          c.fillStyle = bad ? '#ff6b57' : (r + i) % 3 ? '#2f4b8f' : B; c.fillRect(a, y - 7, b - a, 14);
          if (bad) { c.strokeStyle = '#ff6b57'; c.strokeRect(a - 5.5, y - 12.5, b - a + 11, 25); }
        }
      }
    },
    fleet(c, t) { // servers answering a ping, one drops and comes back
      for (let i = 0; i < 15; i++) {
        const x = 72 + (i % 5) * 84, y = 66 + Math.floor(i / 5) * 84, q = (t * .7 + i * .37) % 1, down = i === 7 && t % 8 > 4.5;
        c.strokeStyle = down ? `rgba(255,107,87,${1 - q})` : `rgba(111,157,255,${.8 * (1 - q)})`; c.lineWidth = 1.5;
        c.beginPath(); c.arc(x, y, 9 + q * 26, 0, TAU); c.stroke();
        c.fillStyle = down ? '#ff6b57' : W; c.fillRect(x - 5, y - 5, 10, 10);
      }
    },
    agent(c, t) { // a run moving through the steps of an agent
      const N = [[54, 150], [170, 74], [170, 226], [300, 150], [426, 150]], E = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], ph = (t * .75) % 4;
      const mid = (a, b) => (a[0] + b[0]) / 2;
      c.lineWidth = 1.5;
      E.forEach(([i, j]) => {
        const a = N[i], b = N[j], m = mid(a, b), start = i === 0 ? 0 : i === 3 ? 2 : 1, q = ph - start;
        c.strokeStyle = q > 1 ? B : '#364056'; c.beginPath(); c.moveTo(...a); c.bezierCurveTo(m, a[1], m, b[1], ...b); c.stroke();
        if (q > 0 && q < 1) {
          const u = 1 - q, x = u * u * u * a[0] + 3 * u * u * q * m + 3 * u * q * q * m + q * q * q * b[0], y = u * u * u * a[1] + 3 * u * u * q * a[1] + 3 * u * q * q * b[1] + q * q * q * b[1];
          c.fillStyle = W; c.beginPath(); c.arc(x, y, 6, 0, TAU); c.fill();
        }
      });
      N.forEach(([x, y], i) => {
        const at = [0, 1, 1, 2, 3][i], on = ph >= at; c.fillStyle = on ? B : '#0c1120'; c.strokeStyle = on ? B : G;
        c.fillRect(x - 28, y - 19, 56, 38); c.strokeRect(x - 28, y - 19, 56, 38); c.fillStyle = on ? '#fff' : '#39435a'; c.fillRect(x - 15, y - 2, 30, 4);
      });
    },
    skirt(c, t) { // Butterfly: the real front and back of an A-line skirt, drawn on a cutting mat
      const k = 3.75, q = t % 7, cut = [[0, -1.5], [23.7, -2.5], [26.5, 20], [31.5, 59.7], [31.5, 63.7], [0, 64], [0, -1.5]], sew = [[0, 0], [22.2, -1], [25, 20], [30, 59.7], [0, 60]];
      c.fillStyle = '#0f514c'; c.fillRect(0, 0, 480, 300); c.strokeStyle = '#2b716b'; c.lineWidth = 1;
      for (let x = 3; x < 480; x += 10 * k) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 300); c.stroke(); }
      for (let y = 0; y < 300; y += 10 * k) { c.beginPath(); c.moveTo(0, y); c.lineTo(480, y); c.stroke(); }
      const line = (pts, share) => { // draw only a share of the line, so it looks like a pen
        const d = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let left = d.reduce((a, b) => a + b, 0) * Math.min(1, Math.max(0, share));
        c.beginPath(); c.moveTo(...pts[0]); for (let i = 0; i < d.length && left > 0; i++) { const f = Math.min(1, left / d[i]); c.lineTo(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f); left -= d[i]; } c.stroke();
      };
      [0, 1].forEach(n => {
        c.save(); c.translate(98 + n * 166, 32); c.scale(k, k); const deep = n ? 3 : 0;
        c.fillStyle = '#fff'; c.beginPath(); cut.forEach(p => c.lineTo(...p)); c.fill();
        c.lineWidth = .6; c.strokeStyle = '#111'; line(cut, q / 1.8 - n * .3);
        c.lineWidth = .4; c.strokeStyle = '#a03060'; line(sew, q / 1.8 - 1.1 - n * .3);
        [[6.4, 7.4, 8.4, 8.7], [13.9, 14.8, 15.7, 6.8]].forEach(a => line([[a[0], -.3], [a[1], a[3] + deep], [a[2], -.4]], q - 3.6 - n * .3));
        c.restore();
      });
    },
    clear(c, t) { // a long letter on the left, the plain version on the right
      const L = [150, 132, 158, 96, 146, 120, 154, 80], k = Math.floor(t * .8) % 3, pick = [1, 4, 6][k];
      L.forEach((w, i) => { c.fillStyle = i === pick ? W : '#333c4e'; c.fillRect(36, 48 + i * 27, w, i === pick ? 9 : 7); });
      const y = 48 + pick * 27 + 4, ty = 74 + k * 76; c.strokeStyle = B; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(200, y); c.bezierCurveTo(240, y, 226, ty, 262, ty); c.stroke();
      for (let i = 0; i < 3; i++) {
        const on = i === k, yy = 48 + i * 76; c.strokeStyle = on ? B : '#333c4e'; c.fillStyle = on ? '#14244f' : '#0a0e18'; c.fillRect(262, yy, 182, 54); c.strokeRect(262.5, yy + .5, 181, 53);
        c.fillStyle = on ? W : '#4a5468'; c.fillRect(280, yy + 17, 118, 6); c.fillRect(280, yy + 32, 76, 6);
      }
    }
  };
  // Your space pictures (img/), each with its own movement
  const pic = n => { const i = new Image(); i.src = 'img/' + n + '.jpg'; return i; };
  const P = {}; document.querySelectorAll('canvas[data-art]').forEach(e => { const n = e.dataset.art; if (!ART[n]) P[n] = pic(n); });
  const rows = (c, i, k, x, y, amp) => { // draw a picture in thin rows, each pushed sideways a little
    const w = 480 * k, h = w * i.height / i.width, st = 2; for (let v = 0; v < 300; v += st) { const sy = (v - y) / h * i.height; if (sy < 0 || sy > i.height - 1) continue; c.drawImage(i, 0, sy, i.width, st / h * i.height + .5, x + amp(v), v, w, st + .6); }
  };
  ART.galaxy = (c, t) => { c.save(); c.translate(240, 150); c.rotate(-t * .07); const s = 640 + Math.sin(t * .3) * 24; c.drawImage(P.galaxy, -s * .51, -s * .485, s, s); c.restore(); };
  ART.meteors = (c, t) => {
    const k = 540, d = Math.sin(t * .5) * 14; c.drawImage(P.meteors, -30 - d, -14 + d * .55, k, k * P.meteors.height / P.meteors.width);
    c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const q = (t * (.32 + i * .05) + i * .29) % 1, x = 560 - q * 700, y = -60 + i * 78 + q * 370, L = 90 + i * 22, g = c.createLinearGradient(x, y, x + L, y - L * .53);
      g.addColorStop(0, 'rgba(190,240,255,.95)'); g.addColorStop(.15, 'rgba(40,150,255,.7)'); g.addColorStop(1, 'rgba(0,80,255,0)'); c.strokeStyle = g; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y - L * .53); c.stroke();
    }
    c.restore();
  };
  ART.aurora = (c, t) => {
    rows(c, P.aurora, 1.06, -14, -3, v => v > 238 ? Math.sin(v * .5 + t * 2.4) * (v - 236) * .09 : 0);
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .28 + .24 * Math.sin(t * 1.1); c.drawImage(P.aurora, 0, 0, 735, 350, -14 + Math.sin(t * .45) * 16, -8 + Math.sin(t * .6) * 5, 509, 242); c.restore();
  };
  ART.nebula = (c, t) => { const k = 1.24 + Math.sin(t * .22) * .05; rows(c, P.nebula, k, -240 * (k - 1) + Math.sin(t * .17) * 18, -14, v => Math.sin(v * .026 + t * .8) * 9 + Math.sin(v * .06 - t * .6) * 3); };
  const arts = [...document.querySelectorAll('canvas[data-art]')].map(el => ({ el, c: el.getContext('2d'), f: ART[el.dataset.art] }));
  const inView = r => r.width > 0 && r.bottom > 0 && r.top < innerHeight;
  const paint = () => arts.forEach(a => { if (!inView(a.el.getBoundingClientRect())) return; const im = P[a.el.dataset.art]; if (im && !(im.complete && im.naturalWidth)) return; a.c.fillStyle = '#05070c'; a.c.fillRect(0, 0, 480, 300); a.f(a.c, time + 2.9); });

  // ---------- Lines from the pictures to Neptune ----------
  const hero = $('hero'), wires = $('wires'), pics = [...document.querySelectorAll('.pic')];
  const lines = pics.map(p => {
    const l = document.createElementNS('http://www.w3.org/2000/svg', 'line'); wires.append(l);
    p.addEventListener('pointerenter', () => l.setAttribute('class', 'on')); p.addEventListener('pointerleave', () => l.removeAttribute('class')); return l;
  });
  function wire() {
    const h = hero.getBoundingClientRect(); if (!inView(h) || innerWidth <= 900) return;
    const n = $('neptune').getBoundingClientRect(), cx = n.left + n.width / 2 - h.left, cy = n.top + n.height / 2 - h.top, R = n.width / 2 + 9;
    pics.forEach((p, i) => {
      p.style.transform = `perspective(700px) translateY(${Math.sin(time * .7 + i * 1.9) * 7}px) rotateY(${Math.sin(time * .5 + i) * 7}deg) rotateX(${Math.cos(time * .43 + i * 2) * 5}deg)`;
      const r = p.getBoundingClientRect(), x = r.right - h.left, y = r.top - h.top, d = Math.hypot(cx - x, cy - y) || 1;
      lines[i].style.display = r.width ? '' : 'none';
      [['x1', x], ['y1', y], ['x2', cx - (cx - x) / d * R], ['y2', cy - (cy - y) / d * R]].forEach(([k, v]) => lines[i].setAttribute(k, v.toFixed(1)));
    });
  }

  // ---------- 3D ----------
  let gl = null;
  try { gl = new THREE.WebGLRenderer({ canvas: $('space'), antialias: true }); } catch (e) { $('space').style.display = 'none'; }
  let render3d = () => {}, resize3d = () => {};
  if (gl) {
    gl.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.6 : 2)); gl.setClearColor(0x000000);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, 10, 9000);
    const U = { t: { value: 0 } };
    const NOISE = `
      float hash(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }`;
    const VERT = 'varying vec3 vO, vN, vV; void main(){ vO=normalize(position); vV=normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition); vN=normalize(mat3(modelMatrix)*position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
    const ball = new THREE.SphereGeometry(1, 96, 64);
    const halo = (color, power) => new THREE.Mesh(ball, new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(color) } }, vertexShader: VERT,
      fragmentShader: `uniform vec3 c; varying vec3 vO, vN, vV; void main(){ float e=clamp(dot(normalize(vN),normalize(vV))*2.3,0.,1.); float side=.12+.88*smoothstep(-.75,.8,dot(normalize(vN.xy+.0001),normalize(vec2(.55,.6)))); gl_FragColor=vec4(c*pow(e,${power})*side,1.); }`
    }));

    // Neptune: blue bands, a dark storm with a bright edge, thin white clouds
    const neptune = new THREE.Group();
    const nBall = new THREE.Mesh(ball, new THREE.ShaderMaterial({
      transparent: true, uniforms: U, vertexShader: VERT, fragmentShader: `uniform float t; varying vec3 vO, vN, vV; ${NOISE}
      float spot(vec3 p, float lon, float lat, vec2 s, out float edge){
        float a=atan(p.x,p.z)-lon; a=mod(a+3.14159,6.28318)-3.14159; vec2 q=vec2(a*cos(lat),asin(clamp(p.y,-1.,1.))-lat-a*.13)/s;
        float r=length(q)+(fbm(p*9.+t*.02)-.5)*.34; edge=smoothstep(.24,0.,abs(r-1.02-.12*q.x))*(.25+.75*smoothstep(.35,-.7,q.y)); return smoothstep(1.12,.62,r); }
      void main(){
        vec3 p=vO; float lat=p.y;
        float warp=fbm(p*vec3(2.2,5.,2.2)+vec3(t*.012,0.,0.));
        float band=sin(lat*8.5+warp*3.2)*.5+.5, fine=fbm(vec3(p.x*3.,lat*26.+warp*3.,p.z*3.));
        vec3 deep=vec3(.045,.13,.62), mid=vec3(.10,.33,.95), pale=vec3(.30,.60,1.);
        vec3 c=mix(deep,mid,smoothstep(.05,.8,band*.65+fine*.5)); c=mix(c,pale,smoothstep(.55,1.05,band*.6+fine*.62)*.7);
        c=mix(c,deep*.8,smoothstep(.45,1.,abs(lat))*.65);
        float e1,e2; float s1=spot(p,.05,-.02,vec2(.46,.15),e1), s2=spot(p,2.9,-.5,vec2(.2,.1),e2);
        c=mix(c,vec3(.03,.075,.40),max(s1,s2)*.82);
        vec3 w=vec3(p.x*2.4+t*.01,lat*30.-p.x*3.5+warp*4.,p.z*2.4);
        float cloud=smoothstep(.57,.78,fbm(w))*smoothstep(.38,.6,fbm(p*3.1+4.))*smoothstep(.8,.5,abs(lat));
        cloud=max(cloud*.85,max(e1,e2)*smoothstep(.36,.66,fbm(vec3(p.x*5.,p.y*34.-p.x*6.,p.z*5.)))*1.15);
        c=mix(c,vec3(.93,.97,1.),clamp(cloud,0.,1.)*.9);
        vec3 n=normalize(vN), L=normalize(vec3(.55,.52,.72)); float d=dot(n,L), lit=smoothstep(-.22,.95,d);
        float rim=pow(1.-max(-dot(n,normalize(vV)),0.),3.2);
        gl_FragColor=vec4(c*(lit*1.32+.012)+vec3(.22,.48,1.)*rim*smoothstep(-.15,.7,d)*.95,1.); }`
    }));
    const nTurn = new THREE.Group(); nTurn.add(nBall); nTurn.rotation.z = -.36; neptune.add(nTurn);
    const nHalo = halo('#2f6bff', '2.6'); nHalo.scale.setScalar(1.11); nHalo.renderOrder = 1; neptune.add(nHalo);

    // The ringed planet: pale and calm, rings made of thousands of dots, one moon
    const uranus = new THREE.Group();
    const uBall = new THREE.Mesh(ball, new THREE.ShaderMaterial({
      transparent: true, uniforms: U, vertexShader: VERT, fragmentShader: `varying vec3 vO, vN, vV; ${NOISE}
      void main(){ vec3 n=normalize(vN); float s=fbm(vec3(vO.x*1.5,vO.y*9.,vO.z*1.5)); vec3 c=mix(vec3(.42,.80,.88),vec3(.70,.95,.98),s*.8+vO.y*.25);
        float d=dot(n,normalize(vec3(.6,.35,.7))); float rim=pow(1.-max(-dot(n,normalize(vV)),0.),3.);
        gl_FragColor=vec4(c*(smoothstep(-.3,.9,d)*1.02+.01)+vec3(.45,.85,.95)*rim*smoothstep(-.1,.8,d)*.35,1.); }`
    }));
    uranus.add(uBall);
    const ringPos = [], ringS = [];
    for (let i = 0; i < 26000; i++) {
      const k = Math.random(), r = k < .2 ? 1.5 + Math.random() * .1 : k < .88 ? 1.74 + Math.pow(Math.random(), .7) * .34 : 2.16 + Math.random() * .04, a = Math.random() * TAU;
      ringPos.push(Math.cos(a) * r, (Math.random() - .5) * .012, Math.sin(a) * r); ringS.push(Math.random());
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(ringPos, 3)); rg.setAttribute('s', new THREE.Float32BufferAttribute(ringS, 1));
    const ringU = { px: { value: 1 } };
    const ring = new THREE.Points(rg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: ringU,
      vertexShader: 'attribute float s; uniform float px; varying float v; void main(){ v=s; gl_PointSize=(.8+s*s*1.7)*px; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying float v; void main(){ gl_FragColor=vec4(mix(vec3(.35,.62,.68),vec3(.85,1.,1.),v),.22+v*.6); }'
    }));
    const plane = new THREE.Group(); plane.rotation.set(.3, 0, .42); plane.add(ring); ring.renderOrder = 1; uranus.add(plane);
    const moon = new THREE.Mesh(ball, new THREE.ShaderMaterial({
      transparent: true, vertexShader: VERT, fragmentShader: `varying vec3 vO, vN, vV; ${NOISE} void main(){ float d=dot(normalize(vN),normalize(vec3(.6,.35,.7))); gl_FragColor=vec4(vec3(.92,.96,1.)*(.62+.5*fbm(vO*5.))*smoothstep(-.1,.8,d),1.); }`
    }));
    moon.scale.setScalar(.1); uranus.add(moon);

    // Soft round dots, used by the galaxy and the star dust
    const DOT = 'varying vec4 c; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(c.rgb*c.a*smoothstep(.5,.08,r),1.); }';
    const dots = (pos, dat, vert) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('d', new THREE.Float32BufferAttribute(dat, 3));
      const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: U.t, px: ringU.px, k: { value: 1 } }, vertexShader: 'attribute vec3 d; uniform float t, px, k; varying vec4 c; ' + vert, fragmentShader: DOT }));
      m.frustumCulled = false; return m;
    };
    const bell = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5, few = innerWidth < 700 ? .5 : 1;

    // Galaxy: two long arms of stars around a warm centre
    const gp = [], gd = [];
    for (let i = 0; i < 46000 * few; i++) {
      const q = Math.random(), core = q < .2, r = core ? Math.abs(bell()) * .3 : .1 + Math.pow(Math.random(), .72) * .95, arm = (i % 2) * Math.PI + (i % 7 === 0 ? 1.4 : 0);
      const a = core ? Math.random() * TAU : arm + Math.log(r * 9 + 1) * 2.5 + bell() * (.62 - r * .12), th = (core ? .11 : .028) * (1.1 - r);
      gp.push(Math.cos(a) * r, bell() * th, Math.sin(a) * r); gd.push(r, Math.random(), Math.random());
    }
    const galaxy = new THREE.Group(), gStars = dots(gp, gd, `void main(){ float w=t*.05/(.25+d.x), s=sin(w), q=cos(w); vec3 p=vec3(position.x*q-position.z*s,position.y,position.x*s+position.z*q);
      vec3 blue=mix(vec3(.12,.34,.95),vec3(.62,.85,1.),d.y); vec3 col=mix(vec3(1.,.80,.50),blue,smoothstep(.06,.42,d.x)); if(d.z>.985) col=vec3(1.,.93,.8);
      float big=step(.975,d.z); c=vec4(col,(.20+.42*d.y)*(1.-.55*d.x)+big*.55); gl_PointSize=(1.1+d.y*1.2+big*2.2)*px; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`);
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 u; void main(){ float r=length(u), f=max(0.,1.-r); gl_FragColor=vec4(vec3(1.,.82,.55)*pow(f,7.)*1.5+vec3(.10,.26,.70)*pow(f,2.2)*.42,1.); }' }));
    glow.rotation.x = -Math.PI / 2; const gTilt = new THREE.Group(); gTilt.add(glow, gStars); gTilt.rotation.set(.78, 0, .42); galaxy.add(gTilt);

    // Star dust: folded ribbons of small stars that keep flowing
    const dp = [], dd = [];
    for (let i = 0; i < 80000 * few; i++) { const e = Math.random(); dp.push(Math.random() * 2 - 1, e < .7 ? Math.pow(Math.random(), 2.6) : Math.random(), i % 4); dd.push(Math.random(), Math.random(), Math.random()); }
    const nebula = dots(dp, dd, `void main(){ float x=position.x, e=position.y, n=position.z, T=t*.22;
      float base=sin(x*2.3+n*1.7+T)*.20+sin(x*4.7-n*2.1-T*1.3)*.085+(n-1.5)*.13+x*.12;
      float wide=(.12+.34*pow(.5+.5*sin(x*2.9+n*2.4-T*.8),2.)); float fold=sin(x*7.+e*3.4+n+T*1.6);
      float y=base+e*wide*(n>1.5?-1.:1.)+fold*e*.05; float X=x+sin(e*3.+x*5.+T)*.03;
      float big=step(.988,d.y), fade=smoothstep(1.,.7,abs(x)); c=vec4(mix(vec3(.24,.47,.90),vec3(.86,.94,1.),pow(1.-e,2.5)*.75+d.x*.25),((.34+.62*pow(1.-e,4.))*(.4+.6*d.z)+big*.8)*fade);
      gl_PointSize=(1.35+d.x*1.1+big*2.6)*px; gl_Position=projectionMatrix*modelViewMatrix*vec4(X*.5,y*k,d.z*.05,1.); }`);

    // Northern lights over a dark sea
    const aurU = { t: U.t, asp: { value: 2.6 } };
    const aurora = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: aurU,
      vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float t, asp; varying vec2 u; ${NOISE}
      vec3 sky(vec2 p){ vec3 c=vec3(0.);
        for(int i=0;i<4;i++){ float f=float(i), x=p.x*(1.1+f*.35)+f*3.7;
          float foot=.13+f*.075+.10*(fbm(vec3(x*1.3,f*4.,t*.06))-.5)*2.; float ray=fbm(vec3(x*9.+fbm(vec3(x*2.,t*.1,f))*3.,p.y*.5,t*.22+f*5.)); ray=pow(ray*1.45,2.6);
          float h=p.y-foot, body=smoothstep(-.012,.05,h)*exp(-max(h,0.)*(3.4+f*.5)), patchy=smoothstep(.34,.66,fbm(vec3(x*.9,f*7.,t*.05+2.)));
          c+=mix(vec3(.18,.72,1.),vec3(.42,.30,1.),clamp(h*2.2+f*.12,0.,1.))*ray*body*patchy*1.5; }
        c+=vec3(.10,.42,.85)*exp(-p.y*9.)*(.45+.4*fbm(vec3(p.x*2.,p.y*5.,t*.05)));
        float hill=.028+.075*fbm(vec3(p.x*2.6,3.,1.))*smoothstep(.9,2.4,p.x)+.02*noise(vec3(p.x*11.,1.,1.)); return c*smoothstep(hill-.003,hill+.003,p.y); }
      void main(){ float H=.30; vec2 p=vec2(u.x*asp,(u.y-H)/(1.-H)); vec3 c;
        if(p.y>0.) c=sky(p); else { float d=-p.y, z=.05/(d+.02); float w=(noise(vec3(p.x*5.*z+t*.2,z*24.+t*1.1,t*.3))-.5); c=sky(vec2(p.x+w*.10,d*1.7+abs(w)*.10))*(.62+w*.75)*vec3(.75,.88,1.); c+=vec3(.2,.55,.95)*pow(max(w+.18,0.),3.)*.9*exp(-d*3.); }
        c*=smoothstep(0.,.16,u.y)*smoothstep(1.,.72,u.y)*smoothstep(0.,.1,u.x)*smoothstep(1.,.9,u.x); gl_FragColor=vec4(c,1.); }` }));

    const FLAT = 'varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
    const light = (frag, w = 2, h = 2) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { t: U.t }, vertexShader: FLAT, fragmentShader: 'uniform float t; varying vec2 u; ' + frag })); return m; };

    // Tree of stars: a twisted trunk, branches that keep splitting, roots that swirl out
    const tp = [], td = []; // d = brightness, sparkle, kind (0 tree, 1 root, 2 big star)
    const dot3 = (x, y, z, b, k) => { tp.push(x, y, z); td.push(b, Math.random(), k); };
    const dense = 1 / (few === 1 ? 1 : 1.7);
    for (let n = 0; n < 34; n++) { // trunk strands
      const a0 = n / 34 * TAU, own = .55 + Math.random() * .5;
      for (let q = 0; q < 620 * dense; q++) { const h = Math.random(), a = a0 + h * 4.6, R = (.036 + .10 * Math.pow(1 - h, 3.2) + .012 * Math.pow(h, 6)) * own, j = .003; dot3(Math.cos(a) * R + bell() * j, -.40 + h * .50, Math.sin(a) * R + bell() * j, .5 + .5 * h, 0); }
    }
    const V3 = THREE.Vector3;
    const grow = (from, dir, len, lvl) => {
      const to = dir.clone().multiplyScalar(len).add(from), side = new V3(bell(), bell() * .6, bell()).multiplyScalar(len * .28), n = Math.ceil(len * (lvl < 2 ? 3000 : 680) * dense), wide = .014 * Math.pow(.56, lvl);
      for (let i = 0; i < n; i++) { const q = Math.random(), b = Math.sin(q * Math.PI); dot3(from.x + (to.x - from.x) * q + side.x * b + bell() * wide, from.y + (to.y - from.y) * q + side.y * b + bell() * wide, from.z + (to.z - from.z) * q + side.z * b + bell() * wide, Math.max(.2, 1 - lvl * .15), 0); }
      if (lvl >= 6) { if (Math.random() < .13) dot3(to.x, to.y, to.z, 1, 2); return; }
      for (let i = 0, kids = Math.random() < .4 ? 3 : 2; i < kids; i++) grow(to, dir.clone().add(new V3(bell(), bell() * .8 + .04, bell()).multiplyScalar(.95)).normalize(), len * (.66 + Math.random() * .16), lvl + 1);
    };
    for (let i = 0; i < 20; i++) { const a = i * 2.4, up = i === 0 ? 1 : .06 + (i % 5) * .19, o = Math.sqrt(1 - up * up); grow(new V3(Math.cos(a) * .02, .06 + (i % 3) * .025, Math.sin(a) * .02), new V3(Math.cos(a) * o, up, Math.sin(a) * o), .235 + (i % 3) * .02, 1); }
    for (let n = 0; n < 90; n++) { // roots
      const a0 = n / 90 * TAU + bell() * .16, reach = .55 + Math.random() * .6, turn = 1.5 + Math.random() * .7, dip = Math.random() * .1;
      for (let q = 0; q < 760 * dense; q++) { const h = Math.pow(Math.random(), .8), R = .10 + h * reach, a = a0 + Math.pow(h, 1.2) * turn, w = .004 + h * .028; dot3(Math.cos(a) * R + bell() * w, -.40 - .07 * Math.sqrt(h) - dip * h + bell() * w * .6, Math.sin(a) * R + bell() * w, .95 * (1 - h * .62), 1); }
    }
    for (let n = 0; n < 30; n++) { // hanging threads of light
      const a = Math.random() * TAU, R = .2 + Math.random() * .42, top = .12 + Math.random() * .1, L = .16 + Math.random() * .26, x = Math.cos(a) * R, z = Math.sin(a) * R;
      for (let q = 0; q < 34; q++) dot3(x, top - Math.random() * L, z, .16, 0); dot3(x, top - L, z, 1, 2);
    }
    const tree = new THREE.Group(), tDots = dots(tp, td, `void main(){ vec3 p=position; float root=step(.5,d.z)*step(d.z,1.5), star=step(1.5,d.z), R=length(p.xz);
      p.x+=sin(t*.8+p.y*3.+p.z*2.)*.012*max(p.y+.05,0.)*2.; p.y+=root*sin(R*9.-t*1.5+d.x*3.)*.012*R;
      float run=root*pow(.5+.5*sin(R*7.-t*2.+d.y*1.5),6.)*.55; float tw=.72+.28*sin(t*2.+d.y*60.);
      vec3 col=mix(vec3(.30,.44,1.),vec3(.90,.95,1.),clamp(d.x*.95+run+d.y*.15,0.,1.)); if(star>.5) col=d.y>.75?vec3(1.,.78,.95):vec3(.72,.86,1.);
      c=vec4(col,(.24+.60*d.x*d.x+run*.5)*tw*(1.-star)+star*tw); gl_PointSize=(1.0+d.y*.75+star*(2.6+d.y*2.6))*px*k; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`);
    const aura = light('void main(){ float r=length(u*vec2(1.,1.1)); vec2 q=u-vec2(0.,-.10); float f=max(0.,1.-r); gl_FragColor=vec4(vec3(.13,.17,.55)*f*f*.75+vec3(.55,.70,1.)*exp(-dot(q,q)*22.)*.40,1.); }', 2.1, 1.9);
    aura.position.y = .2; tDots.position.y = -.12; aura.renderOrder = -1; tree.add(aura, tDots); tDots.renderOrder = 1;

    // Ball of light: a white heart, blue wisps, and loops that turn around it
    const orb = new THREE.Group(), loops = new THREE.Group();
    const heart = light(`${NOISE} void main(){ float r=length(u), a=atan(u.y,u.x); vec2 n=u/(r+.0001);
      float w=fbm(vec3(n*1.7,r*2.2-t*.16)+vec3(u*1.3,t*.05)), fine=fbm(vec3(n*4.2,r*3.4-t*.3));
      float wisps=pow(w*1.35,3.)*(.45+fine*1.1)*smoothstep(1.,.15,r)*1.15; float core=exp(-r*r*38.)*2.1+exp(-r*6.5)*.85; float rays=pow(fine*1.35,4.)*exp(-r*4.2)*2.4;
      float ring=exp(-pow((r-.355-.012*sin(a*3.+t*.5))*58.,2.))*(.25+.75*pow(.5+.5*sin(a*1.+t*.45),2.))+exp(-pow((r-.30)*34.,2.))*.30*pow(.5+.5*sin(a*2.-t*.6+1.),2.);
      vec3 c=vec3(.20,.42,.95)*(wisps+core*.5)+vec3(.55,.75,1.)*(rays*.8+ring)+vec3(1.)*(core*.75+rays*.35); gl_FragColor=vec4((1.-exp(-c*1.35))*smoothstep(1.,.8,r),1.); }`, 2.1, 2.1);
    const LOOPS = [[-.26, -.12, .58, .30, .10, .013], [.32, .13, .52, .30, -.35, .009], [.26, .20, .50, .17, .62, .0045], [.10, -.26, .46, .15, 1.15, .005], [-.12, .22, .40, .22, -.7, .009], [-.20, .02, .36, .13, .5, .003], [.16, -.20, .52, .20, -.72, .008], [0, 0, .47, .36, .25, .0035]];
    LOOPS.forEach(([x, y, a, b, turn, thick], n) => {
      const pts = []; for (let i = 0; i < 40; i++) { const q = i / 40 * TAU, e = a * Math.cos(q), f = b * Math.sin(q) * (1 + .22 * Math.sin(q * 2 + n)); pts.push(new V3(x + e * Math.cos(turn) - f * Math.sin(turn), y + e * Math.sin(turn) + f * Math.cos(turn), Math.sin(q + n) * .34)); }
      const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 260, thick, 8, true), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { t: U.t, n: { value: n } },
        vertexShader: 'varying float s, e; void main(){ s=uv.x; vec4 m=modelViewMatrix*vec4(position,1.); e=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz))); gl_Position=projectionMatrix*m; }',
        fragmentShader: 'uniform float t, n; varying float s, e; void main(){ float go=pow(.5+.5*sin(s*6.28318*(1.+mod(n,2.))-t*(.9+n*.12)+n*2.),5.); gl_FragColor=vec4((vec3(.17,.33,.68)*(.42+.3*sin(s*12.56+n))+vec3(.75,.88,1.)*go)*e*e,1.); }'
      })); m.renderOrder = 4; m.userData.n = n; loops.add(m);
    });
    const op = [], od = []; for (let i = 0; i < 260; i++) { const R = .12 + Math.pow(Math.random(), .8) * .75, a = Math.random() * TAU, z = Math.random() * 2 - 1, q = Math.sqrt(1 - z * z); op.push(Math.cos(a) * q * R, z * R * .8, Math.sin(a) * q * R); od.push(Math.random(), Math.random(), Math.random()); }
    const sparks = dots(op, od, 'void main(){ float w=t*(.15+d.x*.25), s=sin(w), q=cos(w); vec3 p=vec3(position.x*q-position.z*s,position.y+sin(t+d.y*9.)*.012,position.x*s+position.z*q); c=vec4(vec3(.68,.84,1.),.55+.45*sin(t*2.+d.z*30.)); gl_PointSize=(1.6+d.x*d.x*4.2)*px; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }');
    sparks.material.depthTest = false; heart.renderOrder = 3; sparks.renderOrder = 5; orb.add(heart, loops, sparks);

    // Blue meteors that cross the whole site
    const fall = [], mGeo = new THREE.PlaneGeometry(1, 1), SLOPE = .53;
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(mGeo, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { o: { value: 0 } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
        fragmentShader: 'uniform float o; varying vec2 u; void main(){ float x=u.x, y=abs(u.y-.5)*2.; float w=mix(.16,.015,x); float line=smoothstep(w,0.,y)*pow(1.-x,1.5); float halo=exp(-y*3.2)*(1.-y)*pow(1.-x,2.6)*.34; vec2 h=vec2((x-.045)*9.,y*1.15); float head=exp(-dot(h,h)*9.); gl_FragColor=vec4((vec3(.10,.42,1.)*(line+halo)*1.2+vec3(.65,.95,1.)*(head*1.2+line*line*.55))*o*smoothstep(0.,.03,x),1.); }' }));
      m.rotation.z = Math.atan(SLOPE); m.renderOrder = -3; m.frustumCulled = false; scene.add(m); fall.push({ m, at: 1.2 + i * .33, i });
    }
    const meteors = () => fall.forEach(f => {
      const q = (time - f.at) / (1.5 + f.i * .16), W2 = innerWidth;
      if (f.x === undefined || q > 1) { if (q > 1) f.at = time + 4.5 + f.i * .3 + Math.random() * 1.6; f.x = (.25 + Math.random() * .95) * W2; f.y = (.05 + Math.random() * .55) * innerHeight; f.s = .55 + Math.random() * .7; f.m.visible = false; return; }
      f.m.visible = q > 0; if (!f.m.visible) return;
      const go = q * W2 * .62, x = f.x - go, y = f.y - innerHeight * .25 + go * SLOPE, L = 340 * f.s; f.m.scale.set(L, 46 * f.s, 1); f.m.position.set(x - W2 / 2 + L * .44, innerHeight / 2 - y + L * .23, 0); f.m.material.uniforms.o.value = Math.sin(Math.min(1, q) * Math.PI);
    });

    // Stars: near ones move more than far ones as you scroll
    const sp = [], sd = []; for (let i = 0; i < 1500; i++) { sp.push(Math.random(), Math.random(), 0); sd.push(Math.random(), Math.random()); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('d', new THREE.Float32BufferAttribute(sd, 2));
    const starU = { t: U.t, sc: { value: 0 }, m: { value: new THREE.Vector2() }, px: ringU.px };
    const stars = new THREE.Points(sg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, uniforms: starU,
      vertexShader: 'attribute vec2 d; uniform float t, sc, px; uniform vec2 m; varying vec3 c; void main(){ float z=.03+d.x*d.x*.16; vec2 q=fract(position.xy+vec2(t*.0016*z*8.,sc*z)+m*z*.12); gl_Position=vec4(q*2.-1.,.9,1.); gl_PointSize=(.8+pow(d.x,5.)*2.4)*px; float tw=.72+.28*sin(t*1.4+d.y*40.); c=mix(vec3(.62,.74,1.),vec3(1.,.95,.88),d.y)*(.16+d.x*.55)*tw; }',
      fragmentShader: 'varying vec3 c; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(c,smoothstep(.5,.2,r)); }'
    }));
    stars.frustumCulled = false; stars.renderOrder = -5;
    scene.add(stars, nebula, galaxy, aurora, tree, neptune, uranus, orb);

    let mx = 0, my = 0, sx = 0, sy = 0;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
    resize3d = () => {
      const w = innerWidth, h = innerHeight; gl.setSize(w, h, false); cam.aspect = w / h; cam.position.z = h / 2 / Math.tan(Math.PI / 18); cam.updateProjectionMatrix(); ringU.px.value = gl.getPixelRatio();
    };
    const place = (obj, id, size) => {
      const r = $(id).getBoundingClientRect(), pad = r.height * .3; obj.visible = r.width > 0 && r.bottom > -pad && r.top < innerHeight + pad;
      if (obj.visible) { obj.position.set(r.left + r.width / 2 - innerWidth / 2, innerHeight / 2 - r.top - r.height / 2, 0); if (size) obj.scale.setScalar(Math.min(r.width, r.height) * size); else obj.scale.set(r.width, r.height, 1); }
      return r;
    };
    render3d = dt => {
      U.t.value = time; sx += (mx - sx) * Math.min(1, dt * 3); sy += (my - sy) * Math.min(1, dt * 3);
      starU.sc.value = scrollY / innerHeight; starU.m.value.set(-sx, sy);
      place(neptune, 'neptune', .5); nBall.rotation.y = spin; neptune.rotation.set(.12 + sy * .22, sx * .3, 0);
      place(uranus, 'uranus', .225); ring.rotation.y = time * .05; uBall.rotation.set(.3, time * .1, .42); uranus.rotation.set(sy * .16, sx * .26, 0);
      const a = time * .22 + .4; moon.position.set(Math.cos(a) * 1.95, -Math.cos(a) * .25 + Math.sin(a) * .5 - .1, Math.sin(a) * 1.7);
      place(galaxy, 'galaxy', .74); galaxy.rotation.set(sy * .2, sx * .3, 0);
      const nr = place(nebula, 'nebula', 0); nebula.scale.set(nr.width, nr.width, nr.width); nebula.material.uniforms.k.value = nr.height / nr.width * .95;
      const ar = place(aurora, 'aurora', 0); aurU.asp.value = ar.width / ar.height;
      meteors(); float();
      const tr = place(tree, 'tree', .56); tDots.material.uniforms.k.value = Math.max(1, Math.min(tr.width, tr.height) / 620); tree.rotation.set(.2 + sy * .1, sx * .3, 0); tDots.rotation.y = time * .07;
      place(orb, 'orb', .5); loops.rotation.set(Math.sin(time * .23) * .35 + sy * .4, Math.sin(time * .17) * .55 + sx * .5, time * .05); loops.children.forEach(m => { m.rotation.z = Math.sin(time * .2 + m.userData.n * 1.7) * .22; m.scale.setScalar(1 + Math.sin(time * .5 + m.userData.n) * .035); });
      gl.render(scene, cam);
    };

    // Drag Neptune to turn it
    const np = $('neptune'); let hold = null;
    np.addEventListener('pointerdown', e => { hold = e.clientX; np.setPointerCapture(e.pointerId); });
    np.addEventListener('pointermove', e => { if (hold === null) return; const d = (e.clientX - hold) * .008; hold = e.clientX; spin += d; push = d * 45; if (still) frame(0); });
    ['pointerup', 'pointercancel'].forEach(n => np.addEventListener(n, () => { hold = null; }));
  }

  // ---------- Pick up the ball of light and leave it anywhere on the site ----------
  const he = $('orb'); let ox = 0, oy = 0, grab = null, px = 0, py = 0;
  function float() { he.style.transform = `translate(${ox + (grab ? 0 : Math.sin(time * .5) * 14)}px,${oy + (grab ? 0 : Math.sin(time * .37 + 1) * 10)}px)`; }
  const onOrb = (x, y) => { const r = he.getBoundingClientRect(), a = (x - r.left - r.width / 2) / (r.width * .4), b = (y - r.top - r.height / 2) / (r.height * .4); return a * a + b * b < 1; };
  const free = e => !(e.target.closest && e.target.closest('a,button,dialog,header,#neptune'));
  const carry = () => { if (!grab) return; ox = grab.ox + px - grab.x; oy = grab.oy + py + scrollY - grab.y; if (still) frame(0); };
  const pickUp = (e, x, y) => { if (!gl || !free(e) || !onOrb(x, y)) return false; px = x; py = y; grab = { x, y: y + scrollY, ox, oy }; document.documentElement.style.cursor = 'grabbing'; return true; };
  const drop = () => { grab = null; document.documentElement.style.cursor = ''; };
  addEventListener('mousedown', e => { if (e.button === 0 && pickUp(e, e.clientX, e.clientY)) e.preventDefault(); });
  addEventListener('mousemove', e => { px = e.clientX; py = e.clientY; if (grab) carry(); else document.documentElement.style.cursor = gl && free(e) && onOrb(px, py) ? 'grab' : ''; });
  addEventListener('mouseup', drop);
  addEventListener('touchstart', e => { if (e.touches.length === 1) pickUp(e, e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  addEventListener('touchmove', e => { if (!grab) return; e.preventDefault(); px = e.touches[0].clientX; py = e.touches[0].clientY; carry(); }, { passive: false });
  addEventListener('touchend', drop); addEventListener('touchcancel', drop);
  addEventListener('scroll', carry, { passive: true });
  $('home').addEventListener('click', () => { ox = oy = 0; if (still) frame(0); });
  function edge() { // near the top or bottom of the screen the page scrolls along
    if (!grab) return; const m = 90, d = py < m + 80 ? py - m - 80 : py > innerHeight - m ? py - innerHeight + m : 0; if (d) scrollBy({ top: d * .16, behavior: 'instant' });
  }

  // ---------- Run ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), btn = $('pause');
  let still = calm.matches, last = 0, raf = 0;
  function frame(dt) { time += dt; spin += dt * (.075 + push); push *= Math.exp(-dt * 2.4); wire(); paint(); render3d(dt); }
  function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; edge(); frame(dt); raf = requestAnimationFrame(loop); }
  function run() { cancelAnimationFrame(raf); btn.textContent = still ? 'Play' : 'Pause'; if (still) frame(0); else { last = performance.now(); raf = requestAnimationFrame(loop); } }
  btn.addEventListener('click', () => { still = !still; run(); });
  calm.addEventListener('change', () => { still = calm.matches; run(); });
  addEventListener('scroll', () => { if (still) frame(0); }, { passive: true });
  addEventListener('resize', () => { resize3d(); if (still) frame(0); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else run(); });
  window.space = { frame, hold() { still = true; cancelAnimationFrame(raf); } }; // used for test pictures
  resize3d(); run();
})();
