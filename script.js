// AI assistance: ChatGPT drafted this small filter using class-style DOM queries,
// an event listener, a function, textContent and the hidden property.
// Review the function and adapt it yourself before submission.
const filterButtons = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
const filterStatus = document.querySelector('#filter-status');

function filterProjects(event) {
  const selected = event.currentTarget.dataset.filter;
  let visibleCount = 0;

  for (const card of projectCards) {
    const show = selected === 'all' || card.dataset.category === selected;
    card.hidden = !show;
    if (show) {
      visibleCount++;
    }
  }

  for (const button of filterButtons) {
    const active = button === event.currentTarget;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }

  filterStatus.textContent = 'Showing ' + visibleCount +
    (visibleCount === 1 ? ' project.' : ' projects.');
}

for (const button of filterButtons) {
  button.addEventListener('click', filterProjects);
}
