// Mobile navigation drawer
const openMobile = document.getElementById('openMobile');
const mobileNav = document.getElementById('mobileNav');

openMobile?.addEventListener('click', () => {
  const expanded = openMobile.getAttribute('aria-expanded') === 'true';
  openMobile.setAttribute('aria-expanded', String(!expanded));
  if (mobileNav) mobileNav.style.display = expanded ? 'none' : 'block';
});

mobileNav?.addEventListener('click', (e) => {
  if (!e.target.closest('a')) return;
  openMobile?.setAttribute('aria-expanded', 'false');
  if (mobileNav) mobileNav.style.display = 'none';
});

// Property directory filtering & live search
const grid = document.getElementById('propertyGrid');
const propSearch = document.getElementById('propSearch');
const clearBtn = document.getElementById('clearFilters');
const filterStatus = document.getElementById('filterStatus');
const chips = Array.from(document.querySelectorAll('.osChip'));
const routes = Array.from(document.querySelectorAll('.route'));

function norm(s) {
  return (s || '').toLowerCase().trim();
}

function getCards() {
  return Array.from(grid?.querySelectorAll('.prop') || []);
}

let activeFilter = 'all';
let query = '';

function setActiveFilter(filterName) {
  activeFilter = norm(filterName) || 'all';
  chips.forEach((btn) => {
    btn.classList.toggle('isActive', norm(btn.dataset.filter) === activeFilter);
  });
}

function matchesFilter(card) {
  if (activeFilter === 'all') return true;
  const cats = (card.dataset.categories || '').split(',').map(norm);
  return cats.includes(activeFilter);
}

function matchesQuery(card) {
  const q = norm(query);
  if (!q) return true;
  const haystack = [
    card.dataset.name,
    card.dataset.domain,
    card.dataset.category,
    card.dataset.desc,
    card.innerText,
  ]
    .map(norm)
    .join(' ');
  return haystack.includes(q);
}

function applyFilters() {
  const cards = getCards();
  let visibleCount = 0;

  cards.forEach((card) => {
    const show = matchesFilter(card) && matchesQuery(card);
    card.style.display = show ? '' : 'none';
    if (show) visibleCount += 1;
  });

  if (filterStatus) {
    if (activeFilter === 'all' && !norm(query)) {
      filterStatus.textContent = `Showing all ${cards.length} properties`;
    } else {
      filterStatus.textContent = `Showing ${visibleCount} of ${cards.length} properties`;
    }
  }
}

chips.forEach((btn) => {
  btn.addEventListener('click', () => {
    setActiveFilter(btn.dataset.filter || 'all');
    applyFilters();
  });
});

propSearch?.addEventListener('input', (e) => {
  query = e.target.value || '';
  applyFilters();
});

clearBtn?.addEventListener('click', () => {
  query = '';
  if (propSearch) propSearch.value = '';
  setActiveFilter('all');
  applyFilters();
});

routes.forEach((routeBtn) => {
  routeBtn.addEventListener('click', () => {
    const targetFilter = routeBtn.dataset.filter || 'all';
    query = '';
    if (propSearch) propSearch.value = '';
    setActiveFilter(targetFilter);
    applyFilters();
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

if (chips.length) {
  setActiveFilter('all');
}
applyFilters();
