const filters = document.querySelector('.filters');
const filterButtons = filters.querySelectorAll('button');
const projects = document.querySelectorAll('.project');
const result = document.querySelector('#filter-result');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;

  const category = button.dataset.filter;
  let visibleCount = 0;
  for (const project of projects) {
    const visible = category === 'all' || project.dataset.category === category;
    project.hidden = !visible;
    if (visible) visibleCount += 1;
  }
  for (const filter of filterButtons) {
    filter.setAttribute('aria-pressed', String(filter === button));
  }
  result.textContent = `${visibleCount} proje gösteriliyor.`;
});
