/* One Piece Encyclopedia — main.js */

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    document.addEventListener('click', e => {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) nav.classList.remove('open');
    });
  }

  // Active nav link
  const links = document.querySelectorAll('.nav-link');
  const current = location.pathname.split('/').pop() || 'index.html';
  links.forEach(l => {
    const href = l.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      l.classList.add('active');
    } else {
      l.classList.remove('active');
    }
  });

  // Search + filter
  const searchInput = document.querySelector('[data-search]');
  const filterBtns = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('[data-name]');

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase() : '';
    const activeFilter = document.querySelector('[data-filter].active');
    const filterVal = activeFilter ? activeFilter.dataset.filter : 'all';

    items.forEach(item => {
      const name = (item.dataset.name || '').toLowerCase();
      const group = (item.dataset.group || '').toLowerCase();
      const matchSearch = !query || name.includes(query);
      const matchFilter = filterVal === 'all' || group === filterVal;
      item.style.display = matchSearch && matchFilter ? '' : 'none';
    });
  }

  if (searchInput) searchInput.addEventListener('input', applyFilters);

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  // Bounty sort
  const sortBtns = document.querySelectorAll('[data-sort]');
  sortBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sortBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});
