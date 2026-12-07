const buttons = Array.from(document.querySelectorAll('[data-filter]'));
const cases = Array.from(document.querySelectorAll('[data-areas]'));
const status = document.querySelector('#filter-status');
for (const button of buttons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    for (const candidate of buttons) candidate.setAttribute('aria-pressed', String(candidate === button));
    let total = 0;
    for (const item of cases) {
      item.hidden = selected !== 'todos' && !item.dataset.areas.split(' ').includes(selected);
      if (!item.hidden) total += 1;
    }
    status.textContent = total === 1 ? '1 caso visible.' : total + ' casos visibles.';
  });
}
