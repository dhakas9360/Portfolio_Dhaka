// Quick jump (Ctrl+K or Cmd+K): search the sections, projects and links by name.
{
  const { projects, profiles, email, resume } = window.SITE;
  const dialog = document.getElementById('cmdk');
  const input = document.getElementById('cmdkInput');
  const list = document.getElementById('cmdkList');
  const empty = document.getElementById('cmdkEmpty');

  const open = url => window.open(url, '_blank', 'noopener');
  const items = [
    ...[...document.querySelectorAll('.nav-link')].map(a => ({ label: a.textContent, hint: 'Section', run: () => { location.hash = a.hash; } })),
    ...projects.filter(p => p.live).map(p => ({ label: `${p.name} live site`, hint: 'Project', run: () => open(p.live) })),
    ...projects.map(p => ({ label: `${p.name} code`, hint: 'Project', run: () => open(p.code) })),
    ...profiles.map(p => ({ label: p.name, hint: 'Profile', run: () => open(p.url) })),
    { label: 'Email Ankit', hint: email, run: () => { location.href = `mailto:${email}`; } },
    { label: 'Resume', hint: 'PDF', run: () => open(resume) },
  ];
  let matches = items, active = 0;

  function render() {
    list.replaceChildren(...matches.map((item, i) => {
      const option = document.createElement('li');
      const hint = document.createElement('span');
      option.id = `cmdk-option-${i}`;
      option.role = 'option';
      option.textContent = item.label;
      hint.textContent = item.hint;
      option.append(hint);
      option.addEventListener('click', () => choose(i));
      return option;
    }));
    empty.hidden = matches.length > 0;
    select(0);
  }
  function select(index) {
    active = index;
    [...list.children].forEach((option, i) => option.setAttribute('aria-selected', i === active));
    const current = list.children[active];
    if (current) {
      input.setAttribute('aria-activedescendant', current.id);
      current.scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  }
  function choose(index) {
    const item = matches[index];
    if (!item) return;
    dialog.close();
    item.run();
  }
  function show() {
    input.value = '';
    matches = items;
    dialog.showModal();
    render();
  }

  document.getElementById('cmdkTrigger').addEventListener('click', show);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      dialog.open ? dialog.close() : show();
    }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  input.addEventListener('input', () => {
    const words = input.value.toLowerCase().split(/\s+/);
    matches = items.filter(item => words.every(word => `${item.label} ${item.hint}`.toLowerCase().includes(word)));
    render();
  });
  input.addEventListener('keydown', e => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && matches.length) { e.preventDefault(); select((active + step + matches.length) % matches.length); }
    if (e.key === 'Enter') { e.preventDefault(); choose(active); }
  });
}
