const groups = [...document.querySelectorAll('[data-division]')];
const filters = document.querySelector('.filters');
function selectDivision(selected) {
  groups.forEach(group => { group.hidden = group !== selected; });
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.target === selected.id));
  }
}
for (const group of groups) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = group.dataset.division;
  button.dataset.target = group.id;
  button.setAttribute('aria-controls', group.id);
  button.addEventListener('click', () => selectDivision(group));
  filters.append(button);
}
selectDivision(groups[0]);
filters.hidden = false;
