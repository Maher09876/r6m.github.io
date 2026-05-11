const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

const filterBtns = document.querySelectorAll('.filter-btn');
const groupAtk = document.getElementById('group-atk');
const groupDef = document.getElementById('group-def');

if (filterBtns.length && groupAtk && groupDef) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach(b => b.className = 'filter-btn');
      if (filter === 'all') btn.classList.add('active-all');
      if (filter === 'atk') btn.classList.add('active-atk');
      if (filter === 'def') btn.classList.add('active-def');

      if (filter === 'all') {
        groupAtk.style.display = '';
        groupDef.style.display = '';
      } else if (filter === 'atk') {
        groupAtk.style.display = '';
        groupDef.style.display = 'none';
      } else {
        groupAtk.style.display = 'none';
        groupDef.style.display = '';
      }
    });
  });
}