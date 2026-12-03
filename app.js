(() => {
  'use strict';
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const names = ['casos', 'boneco', 'campanha', 'folders'];
  function activateTab(name, { focus = false, updateHash = false } = {}) {
    if (!names.includes(name)) return;
    tabs.forEach(tab => {
      const active = tab.dataset.tab === name;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach(panel => { panel.hidden = panel.id !== `panel-${name}`; });
    if (updateHash) history.replaceState(null, '', `#${name}`);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab, { updateHash: true }));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[next].dataset.tab, { focus: true, updateHash: true });
    });
  });
  function readHash() {
    const hash = location.hash.slice(1);
    if (names.includes(hash)) activateTab(hash);
    const targetPanel = document.getElementById(hash)?.closest('[role="tabpanel"]');
    if (targetPanel) activateTab(targetPanel.id.replace('panel-', ''));
  }
  readHash();
  window.addEventListener('hashchange', readHash);
  const photoDialog = document.getElementById('photo-dialog');
  const largePhoto = document.getElementById('photo-large');
  const photoCaption = document.getElementById('photo-caption');
  let photoOpener;
  document.querySelectorAll('#panel-casos .photo-grid:has(.maternity-facade) img, #panel-boneco .photo-grid img, #panel-campanha .photo-grid img').forEach(img => {
    if (!img.hasAttribute('tabindex')) img.tabIndex = 0;
    if (!img.hasAttribute('role')) img.setAttribute('role', 'button');
    if (!img.hasAttribute('aria-label')) img.setAttribute('aria-label', `Ampliar foto: ${img.alt || 'imagem da prática'}`);
    img.addEventListener('click', () => {
      photoOpener = img;
      largePhoto.src = img.currentSrc || img.src;
      largePhoto.alt = img.alt;
      photoCaption.textContent = img.alt;
      photoDialog.showModal();
      photoDialog.querySelector('.photo-close').focus();
    });
    img.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); img.click(); }
    });
  });
  photoDialog.querySelector('.photo-close').addEventListener('click', () => photoDialog.close());
  photoDialog.addEventListener('click', event => { if (event.target === photoDialog) photoDialog.close(); });
  photoDialog.addEventListener('close', () => { largePhoto.removeAttribute('src'); photoOpener?.focus(); });
  const dialog = document.getElementById('pdf-dialog');
  const frame = document.getElementById('pdf-frame');
  const titles = {
    1: 'Guia para os papais e mamães',
    2: 'Meu bebê tem sífilis, e agora, doutor?',
    3: 'Sífilis congênita',
    4: 'Meu filho está amarelo, e agora, doutor?'
  };
  let opener;
  document.querySelectorAll('[data-pdf]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.pdf;
      if (!titles[id]) return;
      opener = button;
      const path = `folder-${id}.pdf`;
      document.getElementById('pdf-title').textContent = titles[id];
      document.getElementById('pdf-open').href = path;
      document.getElementById('pdf-download').href = path;
      frame.title = `Folder: ${titles[id]}`;
      frame.src = `${path}#view=FitH`;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      dialog.querySelector('.close-dialog').focus();
    });
  });
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    frame.removeAttribute('src');
    document.body.style.overflow = '';
    opener?.focus();
  });
})();
