const pilares = [
    { nombre: "Branding y Diseño", icono: "pincel-compas", servicios: [
      { nombre: "Branding integral", precio: 800000 },{ nombre: "Naming", precio: 350000 },
      { nombre: "Slogan corporativo", precio: 200000 },{ nombre: "Storytelling de marca", precio: 450000 },
      { nombre: "Arquitectura de marca", precio: 600000 },{ nombre: "Diseño de logotipo", precio: 500000 },
      { nombre: "Rediseño de logotipo", precio: 400000 },{ nombre: "Manual de marca", precio: 700000 },
      { nombre: "Paleta de colores", precio: 150000 },{ nombre: "Tipografías corporativas", precio: 150000 },
      { nombre: "Iconografía corporativa", precio: 250000 },{ nombre: "Tarjetas de presentación", precio: 100000 },
      { nombre: "Volantes", precio: 80000 },{ nombre: "Pendones", precio: 120000 },
      { nombre: "Catálogos", precio: 300000 },{ nombre: "Papelería corporativa", precio: 250000 },
      { nombre: "Diseño Digital", precio: 500000 }
    ]},
    { nombre: "Modelo de Negocio y Estudio de Mercado", icono: "foco-engranaje", servicios: [
      { nombre: "Investigación de mercado", precio: 1200000 },{ nombre: "Análisis de competencia", precio: 600000 },
      { nombre: "Estudio de clientes potenciales", precio: 700000 },{ nombre: "Análisis de tendencias", precio: 450000 },
      { nombre: "Diseño de propuesta de valor", precio: 550000 },{ nombre: "Segmentación de clientes", precio: 400000 },
      { nombre: "MVP (Producto Mínimo Viable)", precio: 1500000 },{ nombre: "Encuestas", precio: 250000 },
      { nombre: "Entrevistas", precio: 350000 },{ nombre: "Plan de crecimiento", precio: 800000 },
      { nombre: "Estrategias de monetización", precio: 900000 }
    ]},
    { nombre: "Creación y Configuración de Redes Sociales", icono: "redes-grafo", servicios: [
      { nombre: "Configuración Facebook", precio: 200000 },{ nombre: "Configuración Instagram", precio: 250000 },
      { nombre: "Configuración TikTok", precio: 250000 },{ nombre: "Configuración LinkedIn", precio: 300000 },
      { nombre: "Configuración X (Twitter)", precio: 150000 },{ nombre: "Configuración YouTube", precio: 300000 },
      { nombre: "Biografías profesionales", precio: 180000 },{ nombre: "Enlaces inteligentes", precio: 120000 },
      { nombre: "Botones de contacto", precio: 100000 },{ nombre: "Meta Business Manager", precio: 350000 },
      { nombre: "Meta Pixel", precio: 250000 },{ nombre: "Google Business Profile", precio: 200000 },
      { nombre: "YouTube Studio", precio: 200000 },{ nombre: "TikTok Business", precio: 250000 },
      { nombre: "LinkedIn Company Page", precio: 280000 },{ nombre: "WhatsApp Business", precio: 150000 },
      { nombre: "Chatbots", precio: 400000 },{ nombre: "Formularios", precio: 250000 }
    ]},
    { nombre: "Creación de Contenido Digital", icono: "play-chispas", servicios: [
      { nombre: "Reels (x1)", precio: 120000 },{ nombre: "Shorts (x1)", precio: 120000 },
      { nombre: "TikToks (x1)", precio: 120000 },{ nombre: "Carruseles (x3)", precio: 180000 },
      { nombre: "Posts estáticos (x3)", precio: 150000 },{ nombre: "Historias (x5)", precio: 100000 },
      { nombre: "Edición de video (minuto)", precio: 80000 },{ nombre: "Animaciones IA", precio: 200000 },
      { nombre: "Videos corporativos", precio: 1200000 },{ nombre: "Videos comerciales", precio: 1500000 },
      { nombre: "Guiones para videos", precio: 250000 },{ nombre: "Textos para anuncios", precio: 150000 },
      { nombre: "Artículos de blog", precio: 200000 },{ nombre: "Contenido SEO", precio: 300000 },
      { nombre: "Email marketing", precio: 350000 }
    ]},
    { nombre: "Marketing Digital", icono: "diana-flecha", servicios: [
      { nombre: "Meta Ads (gestión mensual)", precio: 900000 },{ nombre: "Instagram Ads", precio: 700000 },
      { nombre: "Facebook Ads", precio: 700000 },{ nombre: "Google Ads", precio: 1000000 },
      { nombre: "YouTube Ads", precio: 800000 },{ nombre: "TikTok Ads", precio: 750000 },
      { nombre: "LinkedIn Ads", precio: 850000 },{ nombre: "SEO (plan mensual)", precio: 1200000 },
      { nombre: "Embudos de venta", precio: 950000 },{ nombre: "Campañas integrales", precio: 1500000 },
      { nombre: "Automatizaciones", precio: 800000 },{ nombre: "Analítica e informes", precio: 600000 }
    ]},
    { nombre: "Desarrollo Web Profesional", icono: "code-globo", servicios: [
      { nombre: "Landing Page", precio: 1000000 },{ nombre: "Sitio corporativo", precio: 2500000 },
      { nombre: "Blog", precio: 1800000 },{ nombre: "Portafolio", precio: 1500000 },
      { nombre: "Micrositio", precio: 1200000 },{ nombre: "Tienda virtual", precio: 3500000 },
      { nombre: "Catálogo online", precio: 2000000 }
    ]},
    { nombre: "Data y Bases de Datos", icono: "cilindro-lupa", servicios: [
      { nombre: "Diseño de base de datos", precio: 1800000 },{ nombre: "Consultoría de datos", precio: 1200000 },
      { nombre: "Migración de datos", precio: 2000000 },{ nombre: "Dashboard de visualización", precio: 2500000 }
    ]}
  ];

  const ICONS = {
    "pincel-compas": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 38l6-6 8 8-6 6-8-8z"/><path d="M16 32l16-16"/><circle cx="36" cy="12" r="4"/><path d="M24 6v6M30 8l-3 5"/></svg>',
    "foco-engranaje": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M24 6a12 12 0 0 0-8 21v5h16v-5a12 12 0 0 0-8-21z"/><path d="M20 38h8M22 42h4"/><circle cx="24" cy="20" r="3"/><path d="M24 14v3M24 23v3M18 20h3M27 20h3"/></svg>',
    "redes-grafo": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="10" r="4"/><circle cx="10" cy="36" r="4"/><circle cx="38" cy="36" r="4"/><circle cx="24" cy="26" r="4"/><path d="M24 14v8M21 28l-9 6M27 28l9 6"/></svg>',
    "play-chispas": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="14" width="28" height="20" rx="3"/><path d="M19 21l8 5-8 5z" fill="currentColor"/><path d="M40 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM40 34l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>',
    "diana-flecha": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="26" r="14"/><circle cx="22" cy="26" r="8"/><circle cx="22" cy="26" r="2" fill="currentColor"/><path d="M28 20l12-12M34 8h6v6"/></svg>',
    "code-globo": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c5 6 5 30 0 36M24 6c-5 6-5 30 0 36"/><path d="M18 20l-3 4 3 4M30 20l3 4-3 4"/></svg>',
    "cilindro-lupa": '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="18" cy="12" rx="10" ry="4"/><path d="M8 12v18c0 2 4.5 4 10 4s10-2 10-4V12"/><path d="M8 21c0 2 4.5 4 10 4s10-2 10-4"/><circle cx="34" cy="34" r="6"/><path d="M39 39l5 5"/></svg>'
  };

  const CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>';

  const fmtCOP = n => '$' + n.toLocaleString('es-CO');

  // Render pilares
  const grid = document.getElementById('pilaresGrid');
  pilares.forEach((p, pi) => {
    const det = document.createElement('details');
    det.className = 'pilar';
    det.innerHTML = `
      <summary>
        <span class="icon">${ICONS[p.icono] || ''}</span>
        <h3>${p.nombre}</h3>
        ${CHEVRON}
      </summary>
      <div class="servicios">
        ${p.servicios.map((s, si) => `
          <label class="servicio-row">
            <input type="checkbox" data-pilar="${pi}" data-servicio="${si}" data-precio="${s.precio}" data-nombre="${s.nombre.replace(/"/g,'&quot;')}">
            <span class="nombre">${s.nombre}</span>
            <span class="precio">${fmtCOP(s.precio)}</span>
          </label>
        `).join('')}
      </div>`;
    grid.appendChild(det);
  });

  // Count selected
  const ctaCount = document.getElementById('ctaCount');
  document.addEventListener('change', e => {
    if (e.target.matches('input[type=checkbox][data-pilar]')) updateCount();
  });
  function getSelected() {
    return [...document.querySelectorAll('input[type=checkbox][data-pilar]:checked')]
      .map(i => ({ nombre: i.dataset.nombre, precio: Number(i.dataset.precio) }));
  }
  function updateCount() { ctaCount.textContent = getSelected().length; }

  // Toast
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // Modal helpers
  function openModal(id) { document.getElementById(id).classList.add('active'); document.body.style.overflow = 'hidden'; }
  function closeModal(el) { el.classList.remove('active'); document.body.style.overflow = ''; }
  document.addEventListener('click', e => {
    if (e.target.matches('[data-close]')) closeModal(e.target.closest('.modal-overlay'));
    if (e.target.classList.contains('modal-overlay')) closeModal(e.target);
  });

  // Cotizar
  document.getElementById('ctaFloat').addEventListener('click', () => {
    const sel = getSelected();
    if (sel.length === 0) { toast('Selecciona al menos un servicio'); return; }
    renderResumen(sel);
    openModal('modalCotizar');
  });
  function renderResumen(sel) {
    const list = document.getElementById('resumenLista');
    list.innerHTML = sel.map(s => `
      <div class="perfil-item">
        <span class="nombre">${s.nombre}</span>
        <span class="precio">${fmtCOP(s.precio)}</span>
      </div>`).join('');
    document.getElementById('resumenTotal').textContent = fmtCOP(sel.reduce((a,b)=>a+b.precio,0));
  }

  document.getElementById('formCotizar').addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const servicios = getSelected();
    if (!servicios.length) return;
    const total = servicios.reduce((a,b)=>a+b.precio,0);
    const usuario = {
      id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
      nombre, email, servicios, total,
      fecha: new Date().toISOString()
    };
    const arr = JSON.parse(localStorage.getItem('disenart_usuarios') || '[]');
    arr.push(usuario);
    localStorage.setItem('disenart_usuarios', JSON.stringify(arr));
    closeModal(document.getElementById('modalCotizar'));
    e.target.reset();
    document.querySelectorAll('input[type=checkbox][data-pilar]:checked').forEach(c => c.checked = false);
    updateCount();
    toast('¡Paquete guardado con éxito!');
  });

  // Perfil
  document.getElementById('perfilBtn').addEventListener('click', () => {
    renderPerfil(); openModal('modalPerfil');
  });
  function renderPerfil() {
    const arr = JSON.parse(localStorage.getItem('disenart_usuarios') || '[]');
    const content = document.getElementById('perfilContent');
    const sub = document.getElementById('perfilSub');
    if (!arr.length) {
      sub.textContent = '';
      content.innerHTML = '<div class="empty">Aún no has armado tu paquete</div>';
      return;
    }
    const u = arr[arr.length - 1];
    sub.textContent = `Cliente: ${u.nombre} · ${u.email}`;
    content.innerHTML = u.servicios.map((s, i) => `
      <div class="perfil-item">
        <span class="nombre">${s.nombre}</span>
        <span class="precio">${fmtCOP(s.precio)}</span>
        <button class="del" data-del="${i}" aria-label="Eliminar">✕</button>
      </div>`).join('') +
      `<div class="total-row"><span class="label">Total</span><span class="amount">${fmtCOP(u.total)}</span></div>
      <div class="btns-row">
        <button class="btn gold" id="waBtn">Solicitar asesoría por WhatsApp</button>
      </div>`;

    content.querySelectorAll('[data-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.del);
        u.servicios.splice(idx, 1);
        u.total = u.servicios.reduce((a,b)=>a+b.precio,0);
        if (u.servicios.length === 0) arr.pop(); else arr[arr.length - 1] = u;
        localStorage.setItem('disenart_usuarios', JSON.stringify(arr));
        renderPerfil();
      });
    });
    const wa = document.getElementById('waBtn');
    if (wa) wa.addEventListener('click', () => {
      const msg = `Hola, soy ${u.nombre}. Quiero solicitar asesoría para los siguientes servicios:%0A%0A` +
        u.servicios.map(s => `• ${s.nombre} – ${fmtCOP(s.precio)}`).join('%0A') +
        `%0A%0ATotal: ${fmtCOP(u.total)}`;
      window.open(`https://wa.me/573001234567?text=${msg}`, '_blank');
    });
  }

  // Hamburger
  const hamb = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  hamb.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamb.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); hamb.setAttribute('aria-expanded', false); }});

  // Admin
  function checkAdmin() {
    if (location.hash === '#admin') {
      const pwd = prompt('Contraseña de administrador');
      if (pwd === 'admin123') {
        document.getElementById('mainSite').style.display = 'none';
        document.getElementById('ctaFloat').style.display = 'none';
        const panel = document.getElementById('adminPanel');
        panel.style.display = 'block';
        renderAdmin();
      } else {
        alert('Contraseña incorrecta');
        location.href = location.pathname;
      }
    }
  }
  function renderAdmin() {
    const arr = JSON.parse(localStorage.getItem('disenart_usuarios') || '[]');
    const c = document.getElementById('adminContent');
    if (!arr.length) { c.innerHTML = '<div class="empty">No hay paquetes cotizados aún</div>'; return; }
    c.innerHTML = `<div class="table-wrap"><table>
      <thead><tr><th>Nombre</th><th>Email</th><th>Servicios</th><th>Total</th><th>Fecha</th></tr></thead>
      <tbody>${arr.map(u => `<tr>
        <td>${u.nombre}</td><td>${u.email}</td>
        <td>${u.servicios.length}</td>
        <td class="amount">${fmtCOP(u.total)}</td>
        <td>${new Date(u.fecha).toLocaleString('es-CO',{dateStyle:'medium',timeStyle:'short'})}</td>
      </tr>`).join('')}</tbody>
    </table></div>`;
  }
  document.getElementById('backSite').addEventListener('click', () => { location.href = location.pathname; });
  checkAdmin();