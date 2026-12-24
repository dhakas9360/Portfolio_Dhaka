// Hero: the typed role line and the live service network behind it.
{
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Typed roles
  const roles = [
    'Backend Engineer @ Aakash',
    'Java | Spring Boot | Kafka | Redis',
    'Building AI apps with RAG and LLMs',
    'LeetCode Knight | Codeforces Expert',
  ];
  const roleText = document.getElementById('roleText');
  let role = 0, length = 0, deleting = false;

  function type() {
    const current = roles[role];
    length += deleting ? -1 : 1;
    roleText.textContent = current.slice(0, length);
    let wait = deleting ? 28 : 62;
    if (!deleting && length === current.length) { deleting = true; wait = 1900; }
    if (deleting && length === 0) { deleting = false; role = (role + 1) % roles.length; wait = 300; }
    setTimeout(type, wait);
  }
  if (reducedMotion) roleText.textContent = roles[0];
  else { roleText.textContent = ''; type(); }

  // Service network: nodes pass packets along their links. Moving the pointer lights up the
  // nearest nodes, and clicking the background sends a burst from the closest one.
  const canvas = document.getElementById('network');
  const hero = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  const colors = ['#7dcfff', '#bb9af7', '#ff7ac6', '#73daca'];
  const top = 84; // keeps nodes out from behind the menu
  let width = 0, height = 0, nodes = [], links = [], packets = [];
  let pointer = null, visible = true, frame = 0, last = 0;

  function build() {
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);

    const count = Math.round(Math.min(34, Math.max(12, width * height / 34000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width, y: top + Math.random() * (height - top),
      dx: (Math.random() - 0.5) * 9, dy: (Math.random() - 0.5) * 9,
      color: colors[i % colors.length], heat: 0,
    }));
    const seen = new Set();
    links = [];
    nodes.forEach((node, i) => {
      nodes.map((other, j) => ({ j, d: Math.hypot(node.x - other.x, node.y - other.y) }))
        .filter(o => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2)
        .forEach(({ j }) => {
          const key = Math.min(i, j) + '-' + Math.max(i, j);
          if (!seen.has(key)) { seen.add(key); links.push([i, j]); }
        });
    });
    packets = [];
  }

  function send(from) {
    const options = links.filter(link => link.includes(from));
    if (!options.length || packets.length > 90) return;
    const link = options[Math.floor(Math.random() * options.length)];
    packets.push({ from, to: link[0] === from ? link[1] : link[0], t: 0, hops: 2 + Math.floor(Math.random() * 3), color: nodes[from].color });
  }

  function draw(seconds) {
    ctx.clearRect(0, 0, width, height);
    for (const node of nodes) {
      node.x += node.dx * seconds;
      node.y += node.dy * seconds;
      if (node.x < 0 || node.x > width) node.dx *= -1;
      if (node.y < top || node.y > height) node.dy *= -1;
      const near = pointer ? Math.max(0, 1 - Math.hypot(node.x - pointer.x, node.y - pointer.y) / 190) : 0;
      node.heat += (Math.max(near, node.heat - seconds * 1.6) - node.heat) * 0.3;
    }
    ctx.lineWidth = 1.2;
    for (const [a, b] of links) {
      ctx.strokeStyle = `rgba(110, 120, 190, ${0.2 + 0.5 * Math.max(nodes[a].heat, nodes[b].heat)})`;
      ctx.beginPath();
      ctx.moveTo(nodes[a].x, nodes[a].y);
      ctx.lineTo(nodes[b].x, nodes[b].y);
      ctx.stroke();
    }
    for (const node of nodes) {
      ctx.globalAlpha = 0.12 + 0.4 * node.heat;
      ctx.fillStyle = node.color;
      ctx.beginPath(); ctx.arc(node.x, node.y, 11 + 7 * node.heat, 0, 7); ctx.fill();
      ctx.globalAlpha = 0.55 + 0.45 * node.heat;
      ctx.fillStyle = '#0f0f17'; ctx.strokeStyle = node.color; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(node.x, node.y, 5, 0, 7); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    packets = packets.filter(p => {
      const a = nodes[p.from], b = nodes[p.to];
      p.t += seconds * 95 / Math.max(40, Math.hypot(a.x - b.x, a.y - b.y));
      const t = Math.min(p.t, 1);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 3, 0, 7); ctx.fill();
      if (p.t < 1) return true;
      b.heat = Math.max(b.heat, 0.7);
      if (--p.hops > 0) send(p.to);
      return false;
    });
  }

  function loop(now) {
    frame = 0;
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (Math.random() < seconds * 5) send(Math.floor(Math.random() * nodes.length));
    draw(seconds);
    start();
  }
  function start() {
    if (!frame && visible && !document.hidden && !reducedMotion) frame = requestAnimationFrame(loop);
  }

  build();
  draw(0);
  start();
  new ResizeObserver(() => {
    if (hero.clientWidth === width && Math.abs(hero.clientHeight - height) < 90) return;
    build();
    draw(0);
  }).observe(hero);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); }).observe(hero);
  document.addEventListener('visibilitychange', start);
  hero.addEventListener('pointermove', e => {
    const box = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
  });
  hero.addEventListener('pointerleave', () => { pointer = null; });
  hero.addEventListener('click', e => {
    if (e.target.closest('a, button')) return;
    const box = canvas.getBoundingClientRect();
    const x = e.clientX - box.left, y = e.clientY - box.top;
    const closest = nodes.reduce((best, n, i) => {
      const d = Math.hypot(n.x - x, n.y - y);
      return d < best.d ? { i, d } : best;
    }, { i: 0, d: Infinity }).i;
    nodes[closest].heat = 1;
    for (let i = 0; i < 8; i++) setTimeout(send, i * 70, closest);
  });
}
