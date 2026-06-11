const cards = [{"label": "Saved recipes", "value": "126", "delta": "+19"}, {"label": "Weekly meals", "value": "18", "delta": "+5"}, {"label": "Pantry matches", "value": "43", "delta": "+12"}, {"label": "Food saved", "value": "2.4kg", "delta": "+31%"}];
const rows = [{"title": "Lemon chickpea bowl", "status": "Quick", "detail": "Uses pantry staples and fresh herbs."}, {"title": "Mushroom risotto", "status": "Dinner", "detail": "Comfort meal with a low-waste prep plan."}, {"title": "Chicken tacos", "status": "Family", "detail": "Flexible toppings for meal prep."}, {"title": "Berry overnight oats", "status": "Breakfast", "detail": "Prepared the night before for busy mornings."}];
const insights = ["Pantry-first recipes reduced grocery spend.", "Vegetarian meals increased to three per week.", "Meal plan generated 31 servings with low waste."];
const storageKey = 'vizvasanlya-recipe-finder-items';
let saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
let filter = 'all';

const statsEl = document.querySelector('#stats');
const listEl = document.querySelector('#list');
const insightsEl = document.querySelector('#insights');
const form = document.querySelector('#add-item');
const input = document.querySelector('#itemInput');

function renderStats() {
  statsEl.innerHTML = cards.map((item) => `
    <article class="metric">
      <span>${item.label}</span>
      <strong>${item.value}</strong>
      <em>${item.delta}</em>
    </article>
  `).join('');
}

function renderList() {
  const visible = rows.filter((row) => filter === 'all' || row.status.includes(filter));
  if (!visible.length) {
    listEl.innerHTML = '<p class="empty">No items match this filter yet.</p>';
    return;
  }
  listEl.innerHTML = visible.map((row) => `
    <article class="row">
      <div>
        <h3>${row.title}</h3>
        <p>${row.detail}</p>
      </div>
      <span class="badge">${row.status}</span>
    </article>
  `).join('');
}

function renderInsights() {
  insightsEl.innerHTML = insights.map((item) => `<li>${item}</li>`).join('');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  saved.unshift({ title: value, status: 'Active', detail: 'Added from the quick capture form.' });
  localStorage.setItem(storageKey, JSON.stringify(saved.slice(0, 10)));
  input.value = '';
  renderList();
});

document.querySelectorAll('.filters button').forEach((button) => {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    document.querySelectorAll('.filters button').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    renderList();
  });
});

renderStats();
renderList();
renderInsights();
