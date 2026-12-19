(() => {
  const menuButton = document.getElementById('menu-button');
  const menu = document.getElementById('menu');
  function toggleMenu(open) {
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }
  menuButton.addEventListener('click', () => toggleMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('click', e => {
    if (!menu.hidden && !menu.contains(e.target) && !menuButton.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { toggleMenu(false); menuButton.focus(); }
  });
})();
