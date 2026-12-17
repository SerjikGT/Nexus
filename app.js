const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

function activateTab(tabId) {
  tabButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabId);
  });
  tabPanels.forEach((panel) => {
    const active = panel.dataset.panel === tabId;
    panel.classList.toggle('is-active', active);
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

document.querySelectorAll('[data-jump]').forEach((el) => {
  el.addEventListener('click', () => {
    const tabId = el.getAttribute('data-jump');
    if (!tabId) return;
    activateTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
