// About: a small terminal that answers questions about Ankit.
// Up and Down walk through earlier commands, and Tab completes a command or an "open" target.
{
  const { projects, profiles, email, resume } = window.SITE;
  const log = document.getElementById('terminalLog');
  const form = document.getElementById('terminalForm');
  const input = document.getElementById('terminalInput');
  const history = [];
  let position = 0;

  const targets = Object.fromEntries([
    ...projects.map(p => [p.id, p.live || p.code]),
    ...profiles.map(p => [p.id, p.url]),
  ]);
  const pad = (rows) => {
    const longest = Math.max(...rows.map(([left]) => left.length));
    return rows.map(([left, right]) => left.padEnd(longest + 2) + right).join('\n');
  };

  const commands = {
    help: ['List the commands', () => pad(Object.entries(commands).map(([name, [about]]) => [name === 'open' ? 'open <name>' : name, about]))],
    whoami: ['Who is this?', () => 'Ankit Dhaka, Software Development Engineer at Aakash Technology Innovation Lab.'],
    projects: ['What I have built', () => pad(projects.map(p => [p.id, p.about])) + '\n\nTry: open pulsewatch'],
    open: ['Open a project or profile', open],
    stack: ['What I work with', () => 'Java, Spring Boot, Spring Security, Kafka, Redis, MySQL, Docker, AWS.\nFor AI: RAG, LangChain4j, FAISS and the OpenAI API.'],
    ratings: ['Contest ratings', () => pad(profiles.filter(p => p.rating).map(p => [p.name, p.rating]))],
    contact: ['How to reach me', () => link(email, `mailto:${email}`)],
    resume: ['Get my resume', () => link('Open the PDF', resume)],
    clear: ['Clear the screen', () => { log.replaceChildren(); }],
  };

  function link(text, url) {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = url;
    if (!url.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function open(name) {
    if (!name) return `Open what? Choose from: ${Object.keys(targets).join(', ')}`;
    if (!Object.hasOwn(targets, name)) return `I don't know "${name}". Choose from: ${Object.keys(targets).join(', ')}`;
    window.open(targets[name], '_blank', 'noopener');
    return link(`Opened ${name}. Use this link if no tab appeared.`, targets[name]);
  }
  function print(className, content) {
    const line = document.createElement('div');
    line.className = className;
    line.append(content);
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }
  function run(text) {
    const typed = text.trim();
    if (!typed) return;
    history.push(typed);
    position = history.length;
    print('typed', typed);
    const [name, ...rest] = typed.toLowerCase().split(/\s+/);
    const reply = Object.hasOwn(commands, name)
      ? commands[name][1](rest.join(' '))
      : `"${name}" isn't a command. Type help to see what I understand.`;
    if (reply) print('reply', reply);
  }
  function complete(text) {
    const opening = text.startsWith('open ');
    const start = opening ? text.slice(5) : text;
    const matches = Object.keys(opening ? targets : commands).filter(name => name.startsWith(start));
    return matches.length === 1 ? (opening ? 'open ' : '') + matches[0] : text;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      position = Math.min(history.length, Math.max(0, position + (e.key === 'ArrowUp' ? -1 : 1)));
      input.value = history[position] || '';
    }
    // Tab only completes when there is something to complete, so it still moves focus otherwise.
    if (e.key === 'Tab' && !e.shiftKey && input.value) {
      const completed = complete(input.value.toLowerCase());
      if (completed !== input.value) { e.preventDefault(); input.value = completed; }
    }
  });
  document.querySelectorAll('.terminal-hints button').forEach(button => {
    button.addEventListener('click', () => run(button.textContent));
  });
  print('reply', 'Hi! Ask me something. Type help, or pick a command below.');
}
