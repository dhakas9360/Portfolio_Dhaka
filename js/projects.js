// Project filter: shows the cards whose data-kind lists the chosen kind.
{
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.project-card');
  const status = document.getElementById('filterStatus');

  buttons.forEach(button => button.addEventListener('click', () => {
    const kind = button.dataset.filter;
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    let shown = 0;
    cards.forEach(card => {
      card.hidden = kind !== 'all' && !card.dataset.kind.split(' ').includes(kind);
      if (!card.hidden) { shown++; card.classList.add('visible'); }
    });
    status.textContent = `Showing ${shown} of ${cards.length} projects`;
  }));
}
