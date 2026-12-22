(() => {
  const STORAGE_KEY = 'maycon_fb_posts_v1';

  const DEFAULT_THUMB_1 =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="88" viewBox="0 0 120 88"><rect width="120" height="88" fill="#0f2544"/><text x="60" y="48" fill="#f97316" font-family="Arial" font-size="14" font-weight="bold" text-anchor="middle">RSS3</text></svg>'
    );

  const initialPosts = [
    {
      id: 'fb-1',
      title: 'Avanço da obra no site',
      caption: 'Mais uma fase concluída com segurança e eficiência. Nosso time segue comprometido com a qualidade em cada entrega.',
      date: '2026-12-28',
      time: '09:00',
      status: 'Agendada',
      tab: 'agendadas',
      mediaUrl: DEFAULT_THUMB_1,
      mediaType: 'image',
    },
    {
      id: 'fb-2',
      title: 'Nosso time em campo',
      caption: 'Profissionais que fazem a diferença todos os dias nas operações industriais da RSS3.',
      date: '2026-12-30',
      time: '14:00',
      status: 'Agendada',
      tab: 'agendadas',
      mediaUrl: DEFAULT_THUMB_1,
      mediaType: 'image',
    },
    {
      id: 'fb-3',
      title: 'Segurança como prioridade',
      caption: 'Na RSS3, a segurança está presente em cada etapa do planejamento e execução.',
      date: '2027-01-02',
      time: '10:00',
      status: 'Em análise',
      tab: 'agendadas',
      mediaUrl: DEFAULT_THUMB_1,
      mediaType: 'image',
    },
    {
      id: 'fb-4',
      title: 'Excelência operacional',
      caption: 'Resultados consistentes através de processos bem definidos e equipe capacitada.',
      date: '2026-12-10',
      time: '11:30',
      status: 'Publicada',
      tab: 'publicadas',
      mediaUrl: DEFAULT_THUMB_1,
      mediaType: 'image',
    },
    {
      id: 'fb-5',
      title: 'Manutenção industrial programada',
      caption: 'Confiabilidade e performance para manter a operação dos nossos clientes sempre em alta.',
      date: '2026-12-05',
      time: '15:00',
      status: 'Publicada',
      tab: 'publicadas',
      mediaUrl: DEFAULT_THUMB_1,
      mediaType: 'image',
    },
    {
      id: 'fb-6',
      title: 'Retrospectiva de projetos 2026',
      caption: 'Rascunho para compilado de conquistas e entregas da RSS3 Soluções Industriais.',
      date: '',
      time: '',
      status: 'Rascunho',
      tab: 'rascunhos',
      mediaUrl: '',
      mediaType: '',
    },
    {
      id: 'fb-7',
      title: 'Campanha de integração de equipe',
      caption: 'Texto em revisão interna para divulgação das novas frentes de trabalho.',
      date: '',
      time: '',
      status: 'Rascunho',
      tab: 'rascunhos',
      mediaUrl: '',
      mediaType: '',
    },
  ];

  // State
  let posts = loadPosts();
  let activeTab = 'agendadas';
  let editingId = null;
  let currentMediaUrl = '';
  let currentMediaType = '';
  let mockLiked = false;

  // DOM Elements
  const sidebar = document.getElementById('sidebar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const postForm = document.getElementById('postForm');
  const editingBadge = document.getElementById('editingBadge');
  const mediaInput = document.getElementById('mediaInput');
  const mediaDropzone = document.getElementById('mediaDropzone');
  const mediaPreviewBox = document.getElementById('mediaPreviewBox');
  const mediaPreviewImg = document.getElementById('mediaPreviewImg');
  const mediaPreviewVideo = document.getElementById('mediaPreviewVideo');
  const removeMediaBtn = document.getElementById('removeMediaBtn');
  const captionInput = document.getElementById('captionInput');
  const charCounter = document.getElementById('charCounter');
  const dateInput = document.getElementById('dateInput');
  const timeInput = document.getElementById('timeInput');
  const datetimeGroup = document.getElementById('datetimeGroup');
  const publishNowToggle = document.getElementById('publishNowToggle');
  const clearBtn = document.getElementById('clearBtn');
  const saveDraftBtn = document.getElementById('saveDraftBtn');
  const submitBtnText = document.getElementById('submitBtnText');

  // Preview DOM
  const previewCaption = document.getElementById('previewCaption');
  const previewMediaPlaceholder = document.getElementById('previewMediaPlaceholder');
  const previewMediaImg = document.getElementById('previewMediaImg');
  const previewMediaVideo = document.getElementById('previewMediaVideo');
  const mockLikeBtn = document.getElementById('mockLikeBtn');
  const previewLikesCount = document.getElementById('previewLikesCount');

  // Management DOM
  const tabBtns = document.querySelectorAll('.tab-btn');
  const countAgendadas = document.getElementById('countAgendadas');
  const countPublicadas = document.getElementById('countPublicadas');
  const countRascunhos = document.getElementById('countRascunhos');
  const searchInput = document.getElementById('searchInput');
  const statusFilter = document.getElementById('statusFilter');
  const postsTableBody = document.getElementById('postsTableBody');
  const emptyState = document.getElementById('emptyState');
  const toastEl = document.getElementById('toast');

  function loadPosts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {
      // ignore storage errors
    }
    return [...initialPosts];
  }

  function savePosts() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch (_) {
      // ignore storage errors
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 3000);
  }

  function setDefaultDateTime() {
    dateInput.value = '2026-12-28';
    timeInput.value = '09:00';
  }

  function updateCharCounter() {
    const len = captionInput.value.length;
    charCounter.textContent = `${len.toLocaleString('pt-BR')} / 4.000`;
  }

  function updatePreview() {
    const text = captionInput.value.trim();
    previewCaption.textContent =
      text ||
      'Equipe RSS3 em mais uma etapa importante do projeto. 🏗️\n\nNosso time segue comprometido com a segurança, qualidade e o cumprimento dos prazos.';

    previewMediaPlaceholder.classList.add('hidden');
    previewMediaImg.classList.add('hidden');
    previewMediaVideo.classList.add('hidden');

    if (currentMediaUrl && currentMediaType === 'video') {
      previewMediaVideo.src = currentMediaUrl;
      previewMediaVideo.classList.remove('hidden');
    } else if (currentMediaUrl) {
      previewMediaImg.src = currentMediaUrl;
      previewMediaImg.classList.remove('hidden');
    } else {
      previewMediaPlaceholder.classList.remove('hidden');
    }
  }

  function setCreatorMedia(url, type) {
    currentMediaUrl = url || '';
    currentMediaType = type || '';

    mediaPreviewImg.classList.add('hidden');
    mediaPreviewVideo.classList.add('hidden');

    if (currentMediaUrl) {
      mediaPreviewBox.classList.remove('hidden');
      mediaDropzone.classList.add('hidden');
      if (currentMediaType === 'video') {
        mediaPreviewVideo.src = currentMediaUrl;
        mediaPreviewVideo.classList.remove('hidden');
      } else {
        mediaPreviewImg.src = currentMediaUrl;
        mediaPreviewImg.classList.remove('hidden');
      }
    } else {
      mediaPreviewBox.classList.add('hidden');
      mediaDropzone.classList.remove('hidden');
      mediaInput.value = '';
    }

    updatePreview();
  }

  function resetForm() {
    editingId = null;
    editingBadge.classList.add('hidden');
    captionInput.value = '';
    publishNowToggle.checked = false;
    datetimeGroup.classList.remove('disabled');
    submitBtnText.textContent = 'Agendar publicação';
    setDefaultDateTime();
    setCreatorMedia('', '');
    updateCharCounter();
  }

  function formatDateTimeDisplay(dateStr, timeStr) {
    if (!dateStr) return 'Sem agendamento';
    const [year, month, day] = dateStr.split('-');
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const monthName = months[parseInt(month, 10) - 1] || month;
    return `${day}/${monthName}/${year}${timeStr ? ` às ${timeStr}` : ''}`;
  }

  function getStatusClass(status) {
    switch (status) {
      case 'Agendada':
        return 'status-agendada';
      case 'Publicada':
        return 'status-publicada';
      case 'Em análise':
        return 'status-analise';
      default:
        return 'status-rascunho';
    }
  }

  function extractTitle(caption) {
    const firstLine = caption.split('\n')[0].trim();
    if (!firstLine) return 'Publicação sem título';
    return firstLine.length > 42 ? firstLine.slice(0, 42) + '...' : firstLine;
  }

  function updateTabCounts() {
    countAgendadas.textContent = posts.filter((p) => p.tab === 'agendadas').length;
    countPublicadas.textContent = posts.filter((p) => p.tab === 'publicadas').length;
    countRascunhos.textContent = posts.filter((p) => p.tab === 'rascunhos').length;
  }

  function renderTable() {
    updateTabCounts();

    const query = searchInput.value.trim().toLowerCase();
    const statusVal = statusFilter.value;

    const filtered = posts.filter((post) => {
      if (post.tab !== activeTab) return false;
      if (statusVal !== 'todos' && post.status !== statusVal) return false;
      if (query) {
        const hay = `${post.title} ${post.caption}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    postsTableBody.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    filtered.forEach((post) => {
      const tr = document.createElement('tr');

      const thumbHtml = post.mediaUrl
        ? `<img class="post-thumb" src="${post.mediaUrl}" alt="" />`
        : `<div class="post-thumb">Texto</div>`;

      const unscheduleBtn =
        post.tab === 'agendadas'
          ? `<button type="button" class="icon-btn" data-action="unschedule" data-id="${post.id}" title="Retirar da programação" aria-label="Retirar da programação">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
             </button>`
          : '';

      tr.innerHTML = `
        <td>
          <div class="post-content-cell">
            ${thumbHtml}
            <div class="post-text">
              <span class="post-title">${escapeHtml(post.title)}</span>
              <span class="post-excerpt">${escapeHtml(post.caption)}</span>
            </div>
          </div>
        </td>
        <td>
          <span class="post-datetime">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            ${formatDateTimeDisplay(post.date, post.time)}
          </span>
        </td>
        <td>
          <span class="status-badge ${getStatusClass(post.status)}">${post.status}</span>
        </td>
        <td class="actions-col">
          <div class="row-actions">
            <button type="button" class="icon-btn" data-action="edit" data-id="${post.id}" title="Editar" aria-label="Editar publicação">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="duplicate" data-id="${post.id}" title="Duplicar" aria-label="Duplicar publicação">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
            ${unscheduleBtn}
            <button type="button" class="icon-btn danger" data-action="delete" data-id="${post.id}" title="Excluir" aria-label="Excluir publicação">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        </td>
      `;

      postsTableBody.appendChild(tr);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Event Listeners
  const navItems = document.querySelectorAll('.nav-item[data-page]');
  const pageViews = document.querySelectorAll('.page-view');
  const headerTitle = document.getElementById('headerTitle');
  const headerSubtitle = document.getElementById('headerSubtitle');
  const headerIcon = document.getElementById('headerIcon');

  const pageMeta = {
    dashboard: {
      title: 'Bom dia, Lucas!',
      subtitle: 'Aqui está o resumo da comunicação da RSS3.',
      color: '#0f2544',
      hideIcon: true,
    },
    instagram: {
      title: 'Instagram',
      subtitle: 'Gerencie, crie e agende publicações para o Instagram da RSS3.',
      color: '#e1306c',
    },
    linkedin: {
      title: 'LinkedIn',
      subtitle: 'Gerencie, crie e agende publicações para o LinkedIn da RSS3.',
      color: '#0a66c2',
    },
    facebook: {
      title: 'Facebook',
      subtitle: 'Gerencie, crie e agende publicações para o Facebook da RSS3.',
      color: '#1877f2',
    },
    configuracoes: {
      title: 'Configurações',
      subtitle: 'Gerencie as preferências do sistema MAYCON – RSS3 Comunicação.',
      color: '#475569',
    },
  };

  function navigateTo(page) {
    if (!pageMeta[page]) return;
    navItems.forEach((item) => {
      const isMatch = item.dataset.page === page;
      item.classList.toggle('active', isMatch);
      if (isMatch) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
    pageViews.forEach((view) => {
      view.classList.toggle('hidden', view.id !== `view-${page}`);
    });
    headerTitle.textContent = pageMeta[page].title;
    headerSubtitle.textContent = pageMeta[page].subtitle;
    headerIcon.style.background = pageMeta[page].color;
    headerIcon.classList.toggle('hidden', Boolean(pageMeta[page].hideIcon));
    sidebar.classList.remove('open');
  }

  document.querySelectorAll('.dash-link[data-goto]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.dataset.goto);
    });
  });

  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.page);
    });
  });

  mobileMenuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  mediaInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const reader = new FileReader();
    reader.onload = (ev) => {
      setCreatorMedia(ev.target.result, isVideo ? 'video' : 'image');
    };
    reader.readAsDataURL(file);
  });

  removeMediaBtn.addEventListener('click', () => {
    setCreatorMedia('', '');
  });

  captionInput.addEventListener('input', () => {
    updateCharCounter();
    updatePreview();
  });

  publishNowToggle.addEventListener('change', () => {
    const now = publishNowToggle.checked;
    datetimeGroup.classList.toggle('disabled', now);
    submitBtnText.textContent = now ? 'Publicar agora' : 'Agendar publicação';
  });

  clearBtn.addEventListener('click', () => {
    resetForm();
    showToast('Formulário limpo.');
  });

  saveDraftBtn.addEventListener('click', () => {
    const caption = captionInput.value.trim();
    if (!caption && !currentMediaUrl) {
      showToast('Adicione uma legenda ou mídia para salvar o rascunho.');
      return;
    }

    if (editingId) {
      const idx = posts.findIndex((p) => p.id === editingId);
      if (idx !== -1) {
        posts[idx] = {
          ...posts[idx],
          title: extractTitle(caption),
          caption,
          date: '',
          time: '',
          status: 'Rascunho',
          tab: 'rascunhos',
          mediaUrl: currentMediaUrl,
          mediaType: currentMediaType,
        };
      }
      showToast('Rascunho atualizado.');
    } else {
      posts.unshift({
        id: 'fb-' + Date.now(),
        title: extractTitle(caption),
        caption,
        date: '',
        time: '',
        status: 'Rascunho',
        tab: 'rascunhos',
        mediaUrl: currentMediaUrl,
        mediaType: currentMediaType,
      });
      showToast('Publicação salva nos rascunhos.');
    }

    savePosts();
    resetForm();
    activeTab = 'rascunhos';
    syncTabsUI();
    renderTable();
  });

  postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const caption = captionInput.value.trim();
    if (!caption && !currentMediaUrl) {
      showToast('Escreva uma legenda ou adicione uma mídia.');
      return;
    }

    const isNow = publishNowToggle.checked;
    const nowDate = new Date();
    const todayStr = nowDate.toISOString().split('T')[0];
    const nowTimeStr = nowDate.toTimeString().slice(0, 5);

    const postDate = isNow ? todayStr : dateInput.value;
    const postTime = isNow ? nowTimeStr : timeInput.value;

    if (!isNow && (!postDate || !postTime)) {
      showToast('Selecione a data e o horário para agendar.');
      return;
    }

    const newStatus = isNow ? 'Publicada' : 'Agendada';
    const newTab = isNow ? 'publicadas' : 'agendadas';

    if (editingId) {
      const idx = posts.findIndex((p) => p.id === editingId);
      if (idx !== -1) {
        posts[idx] = {
          ...posts[idx],
          title: extractTitle(caption),
          caption,
          date: postDate,
          time: postTime,
          status: newStatus,
          tab: newTab,
          mediaUrl: currentMediaUrl,
          mediaType: currentMediaType,
        };
      }
      showToast(isNow ? 'Publicação realizada!' : 'Publicação atualizada.');
    } else {
      posts.unshift({
        id: 'fb-' + Date.now(),
        title: extractTitle(caption),
        caption,
        date: postDate,
        time: postTime,
        status: newStatus,
        tab: newTab,
        mediaUrl: currentMediaUrl,
        mediaType: currentMediaType,
      });
      showToast(isNow ? 'Publicado no Facebook (simulado)!' : 'Publicação agendada com sucesso!');
    }

    savePosts();
    resetForm();
    activeTab = newTab;
    syncTabsUI();
    renderTable();
  });

  function syncTabsUI() {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === activeTab;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      syncTabsUI();
      renderTable();
    });
  });

  searchInput.addEventListener('input', renderTable);
  statusFilter.addEventListener('change', renderTable);

  postsTableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const post = posts.find((p) => p.id === id);
    if (!post) return;

    if (action === 'edit') {
      editingId = post.id;
      editingBadge.classList.remove('hidden');
      captionInput.value = post.caption;
      dateInput.value = post.date || '2026-12-28';
      timeInput.value = post.time || '09:00';
      publishNowToggle.checked = false;
      datetimeGroup.classList.remove('disabled');
      submitBtnText.textContent = 'Salvar alterações';
      setCreatorMedia(post.mediaUrl, post.mediaType || 'image');
      updateCharCounter();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Editando publicação selecionada.');
    } else if (action === 'duplicate') {
      const copy = {
        ...post,
        id: 'fb-' + Date.now(),
        title: `${post.title} (Cópia)`,
        status: 'Rascunho',
        tab: 'rascunhos',
        date: '',
        time: '',
      };
      posts.unshift(copy);
      savePosts();
      activeTab = 'rascunhos';
      syncTabsUI();
      renderTable();
      showToast('Publicação duplicada para Rascunhos.');
    } else if (action === 'unschedule') {
      post.status = 'Rascunho';
      post.tab = 'rascunhos';
      post.date = '';
      post.time = '';
      savePosts();
      renderTable();
      showToast('Publicação retirada da programação e movida para Rascunhos.');
    } else if (action === 'delete') {
      posts = posts.filter((p) => p.id !== id);
      if (editingId === id) resetForm();
      savePosts();
      renderTable();
      showToast('Publicação excluída.');
    }
  });

  mockLikeBtn.addEventListener('click', () => {
    mockLiked = !mockLiked;
    mockLikeBtn.classList.toggle('liked', mockLiked);
    previewLikesCount.textContent = mockLiked ? '127' : '126';
  });

  // Init
  setDefaultDateTime();
  updateCharCounter();
  updatePreview();
  renderTable();
})();
