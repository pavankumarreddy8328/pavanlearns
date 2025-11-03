(function(){
  const base = (typeof window.__BASE_PATH === 'string') ? window.__BASE_PATH : '';

  function $(sel, root=document){ return root.querySelector(sel); }
  function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

  async function injectPartials(){
    // Header
    const headerHost = document.getElementById('site-header');
    if (headerHost) {
      const res = await fetch(base + 'partials/header.html');
      headerHost.innerHTML = await res.text();
      // Fix home link to work from nested pages
      const homeLink = headerHost.querySelector('.site-title');
      if (homeLink) homeLink.setAttribute('href', base + 'index.html');
      setupSearch();
      setupMenuToggle();
    }
    // Footer
    const footerHost = document.getElementById('site-footer');
    if (footerHost) {
      const res = await fetch(base + 'partials/footer.html');
      footerHost.innerHTML = await res.text();
      const year = new Date().getFullYear();
      const yearEl = footerHost.querySelector('[data-year]');
      if (yearEl) yearEl.textContent = String(year);
    }
  }

  function normalize(str){ return (str || '').toLowerCase().trim(); }

  function pathEndsWith(href){
    // Normalize for project pages: href might be like 'pages/java/generics.html'
    const p = window.location.pathname;
    return p.endsWith(href) || p.endsWith('/' + href);
  }

  async function renderSidebar(){
    try {
      const res = await fetch(base + 'content/toc.json');
      const toc = await res.json();
      const sidebar = document.getElementById('sidebar');
      if (!sidebar) return;
      sidebar.innerHTML = '';

      Object.keys(toc).forEach(section => {
        const sec = document.createElement('section');
        sec.className = 'sidebar-section';
        const h = document.createElement('h3');
        h.textContent = section;
        sec.appendChild(h);
        const ul = document.createElement('ul');
        ul.className = 'sidebar-list';
        (toc[section] || []).forEach(item => {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.textContent = item.title;
          a.href = base + item.path;
          a.dataset.title = normalize(item.title);
          if (pathEndsWith(item.path)) a.classList.add('active');
          li.appendChild(a);
          ul.appendChild(li);
        });
        sec.appendChild(ul);
        sidebar.appendChild(sec);
      });
    } catch (e) {
      console.error('Failed to load sidebar', e);
    }
  }

  function setupSearch(){
    const input = document.getElementById('site-search');
    if (!input) return;
    input.addEventListener('input', () => {
      const q = normalize(input.value);
      const items = $all('#sidebar .sidebar-list a');
      items.forEach(a => {
        const match = !q || a.dataset.title.includes(q);
        a.parentElement.style.display = match ? '' : 'none';
      });
    });
  }

  function setupMenuToggle(){
    const btn = document.getElementById('menu-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = !document.body.classList.contains('sidebar-open');
      document.body.classList.toggle('sidebar-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  document.addEventListener('DOMContentLoaded', async () => {
    await injectPartials();
    await renderSidebar();
  });
})();
