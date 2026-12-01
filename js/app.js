const STREAM_URL = 'https://sv15.hdradios.net:8914/stream';
const API_URL = 'https://painel.hdradios.net/api-json/VkRCU2NtVkZOVUpRVkRBOStS';
const NEWS_RSS = 'https://news.google.com/rss/search?q=Angra+dos+Reis&hl=pt-BR&gl=BR&ceid=BR:pt-BR';
const NEWS_ACIDADE_RSS = 'https://news.google.com/rss/search?q=site:acidadecostaverde.com.br&hl=pt-BR&gl=BR&ceid=BR:pt-BR';
const NEWS_PAGE = 'https://news.google.com/search?q=Angra%20dos%20Reis&hl=pt-BR&gl=BR&ceid=BR:pt-BR';
const NEWS_WP = 'https://costazul.fm/wp-json/wp/v2/posts?per_page=12&_embed=wp%3Afeaturedmedia&orderby=date&order=desc';
const NEWS_WP_ANGRA = `${NEWS_WP}&search=Angra%20dos%20Reis`;
const NEWS_PORTAL = 'https://costazul.fm/';

const schedule = {
  'Segunda': [
    { programa: 'Manhã Positiva', apresentador: 'Viny Gomes', inicio: '06:00', fim: '08:00' },
    { programa: 'Bom Dia, Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '10:00' },
    { programa: 'Painel de Controle', apresentador: 'Cristiano Ferreira', inicio: '10:00', fim: '12:00' },
    { programa: 'Seleção Brasil', apresentador: 'Cristiano Ferreira', inicio: '12:00', fim: '13:00' },
    { programa: 'Rádio Controle', apresentador: 'Gilson Silva', inicio: '13:00', fim: '15:00' },
    { programa: 'Programa Du Faria', apresentador: 'Flávio Faria', inicio: '15:00', fim: '18:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Viny Gomes', inicio: '18:00', fim: '20:00' },
    { programa: 'Sacolejo', apresentador: 'Zareta Jr', inicio: '20:00', fim: '22:00' },
    { programa: 'Estação Dez', apresentador: 'Zareta Jr', inicio: '22:00', fim: '00:00' }
  ],
  'Terça': [
    { programa: 'Manhã Positiva', apresentador: 'Viny Gomes', inicio: '06:00', fim: '08:00' },
    { programa: 'Bom Dia, Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '10:00' },
    { programa: 'Painel de Controle', apresentador: 'Cristiano Ferreira', inicio: '10:00', fim: '12:00' },
    { programa: 'Seleção Brasil', apresentador: 'Cristiano Ferreira', inicio: '12:00', fim: '13:00' },
    { programa: 'Rádio Controle', apresentador: 'Gilson Silva', inicio: '13:00', fim: '15:00' },
    { programa: 'Programa Du Faria', apresentador: 'Flávio Faria', inicio: '15:00', fim: '18:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Viny Gomes', inicio: '18:00', fim: '20:00' },
    { programa: 'Sacolejo', apresentador: 'Zareta Jr', inicio: '20:00', fim: '22:00' },
    { programa: 'Estação Dez', apresentador: 'Zareta Jr', inicio: '22:00', fim: '00:00' }
  ],
  'Quarta': [
    { programa: 'Manhã Positiva', apresentador: 'Viny Gomes', inicio: '06:00', fim: '08:00' },
    { programa: 'Bom Dia, Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '10:00' },
    { programa: 'Painel de Controle', apresentador: 'Cristiano Ferreira', inicio: '10:00', fim: '12:00' },
    { programa: 'Seleção Brasil', apresentador: 'Cristiano Ferreira', inicio: '12:00', fim: '13:00' },
    { programa: 'Rádio Controle', apresentador: 'Gilson Silva', inicio: '13:00', fim: '15:00' },
    { programa: 'Programa Du Faria', apresentador: 'Flávio Faria', inicio: '15:00', fim: '18:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Viny Gomes', inicio: '18:00', fim: '20:00' },
    { programa: 'Sacolejo', apresentador: 'Zareta Jr', inicio: '20:00', fim: '22:00' },
    { programa: 'Estação Dez', apresentador: 'Zareta Jr', inicio: '22:00', fim: '00:00' }
  ],
  'Quinta': [
    { programa: 'Manhã Positiva', apresentador: 'Viny Gomes', inicio: '06:00', fim: '08:00' },
    { programa: 'Bom Dia, Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '10:00' },
    { programa: 'Painel de Controle', apresentador: 'Cristiano Ferreira', inicio: '10:00', fim: '12:00' },
    { programa: 'Seleção Brasil', apresentador: 'Cristiano Ferreira', inicio: '12:00', fim: '13:00' },
    { programa: 'Rádio Controle', apresentador: 'Gilson Silva', inicio: '13:00', fim: '15:00' },
    { programa: 'Programa Du Faria', apresentador: 'Flávio Faria', inicio: '15:00', fim: '18:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Viny Gomes', inicio: '18:00', fim: '20:00' },
    { programa: 'Sacolejo', apresentador: 'Zareta Jr', inicio: '20:00', fim: '22:00' },
    { programa: 'Estação Dez', apresentador: 'Zareta Jr', inicio: '22:00', fim: '00:00' }
  ],
  'Sexta': [
    { programa: 'Manhã Positiva', apresentador: 'Viny Gomes', inicio: '06:00', fim: '08:00' },
    { programa: 'Bom Dia, Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '10:00' },
    { programa: 'Painel de Controle', apresentador: 'Cristiano Ferreira', inicio: '10:00', fim: '12:00' },
    { programa: 'Seleção Brasil', apresentador: 'Cristiano Ferreira', inicio: '12:00', fim: '13:00' },
    { programa: 'Rádio Controle', apresentador: 'Gilson Silva', inicio: '13:00', fim: '15:00' },
    { programa: 'Programa Du Faria', apresentador: 'Flávio Faria', inicio: '15:00', fim: '18:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Viny Gomes', inicio: '18:00', fim: '20:00' },
    { programa: 'Versões ao Vivo', apresentador: 'Zareta', inicio: '20:00', fim: '22:00' }
  ],
  'Sábado': [
    { programa: 'Sertão na Cidade', apresentador: 'Zareta', inicio: '05:30', fim: '08:00' },
    { programa: 'Especial Roberto Carlos', apresentador: 'Viny Gomes', inicio: '08:00', fim: '09:00' },
    { programa: 'Sabadão Show', apresentador: 'Marco Aurélio', inicio: '09:00', fim: '12:00' },
    { programa: 'Programação Normal', apresentador: 'Equipe Positiva', inicio: '13:00', fim: '18:00' },
    { programa: 'Versões ao Vivo', apresentador: 'Zareta', inicio: '18:00', fim: '20:00' },
    { programa: 'Folia Positiva', apresentador: 'Zareta', inicio: '20:00', fim: '22:00' }
  ],
  'Domingo': [
    { programa: 'Seleção Brasil', apresentador: 'ZARETA', inicio: '06:00', fim: '08:00' },
    { programa: 'Clube do Choro Positiva', apresentador: 'ZARETA', inicio: '08:00', fim: '09:00' },
    { programa: 'Sacolejo', apresentador: 'ZARETA', inicio: '09:00', fim: '13:00' },
    { programa: 'Batidão', apresentador: 'Equipe Positiva', inicio: '13:00', fim: '15:00' },
    { programa: 'Paradão Sertanejo', apresentador: 'Equipe Positiva', inicio: '15:00', fim: '17:00' },
    { programa: 'Rock Overdrive', apresentador: 'Zareta Jr', inicio: '17:00', fim: '19:00' },
    { programa: 'Clube do Choro Positiva', apresentador: 'ZARETA', inicio: '19:00', fim: '21:00' },
    { programa: 'Programação Normal', apresentador: 'Equipe Positiva', inicio: '21:00', fim: '23:55' }
  ]
};

const hosts = [
  {
    nome: 'Viny Gomes',
    programas: ['Manhã Positiva', 'Paradão Sertanejo'],
    bio: 'Abre o dia com música, informação e a energia de quem acorda com a Positiva.',
    foto: 'assets/viny.png'
  },
  {
    nome: 'Cristiano Ferreira',
    programas: ['Painel de Controle', 'Seleção Brasil'],
    bio: 'Comanda a informação e a opinião que conectam Angra dos Reis ao resto do país.',
    foto: 'assets/cris.png'
  }
];

const dayOrder = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const headerPlayBtn = document.getElementById('headerPlayBtn');
const headerPlayIcon = document.getElementById('headerPlayIcon');
const headerPlayText = document.getElementById('headerPlayText');
const footerPlayBtn = document.getElementById('footerPlayBtn');
const volumeRange = document.getElementById('volumeRange');
const statusEl = document.getElementById('playerStatus');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const listenerCount = document.getElementById('listenerCount');
const dayTabs = document.getElementById('dayTabs');
const scheduleGrid = document.getElementById('scheduleGrid');
const hostsGrid = document.getElementById('hostsGrid');
const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
const playerBox = document.querySelector('.player-box');

let isPlaying = false;
let activeDay = dayOrder[new Date().getDay()];

function setStatus(text) { statusEl.textContent = text; }

function syncPlayUi(playing) {
  playIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
  playBtn.setAttribute('aria-label', playing ? 'Pausar' : 'Tocar');
  headerPlayIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
  headerPlayText.textContent = playing ? 'Pausar' : 'Ouvir ao vivo';
  footerPlayBtn.innerHTML = playing ? '<i class="fa-solid fa-pause"></i> Pausar' : '<i class="fa-solid fa-play"></i> Ouvir agora';
  if (playerBox) playerBox.classList.toggle('is-playing', playing);
}

function togglePlay() {
  if (!audio.src) audio.src = STREAM_URL;
  if (isPlaying) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    isPlaying = false;
    syncPlayUi(false);
    setStatus('Pausado');
    return;
  }
  setStatus('Conectando ao vivo...');
  audio.play().then(() => {
    isPlaying = true;
    syncPlayUi(true);
    setStatus('Transmitindo ao vivo');
  }).catch(() => {
    isPlaying = false;
    syncPlayUi(false);
    setStatus('Não foi possível iniciar o áudio. Tente novamente.');
  });
}

const CURRENCY_ICONS = [
  [/d[oó]lar/i, 'fa-solid fa-dollar-sign'],
  [/euro/i, 'fa-solid fa-euro-sign'],
  [/peso/i, 'fa-solid fa-money-bill-wave'],
  [/libra/i, 'fa-solid fa-sterling-sign'],
  [/bitcoin/i, 'fa-brands fa-bitcoin']
];

function currencyIcon(name) {
  const found = CURRENCY_ICONS.find(([pattern]) => pattern.test(String(name || '')));
  return found ? found[1] : 'fa-solid fa-coins';
}

const SIGN_LABELS = {
  aries: 'Áries', taurus: 'Touro', gemini: 'Gêmeos', cancer: 'Câncer',
  leo: 'Leão', virgo: 'Virgem', libra: 'Libra', scorpio: 'Escorpião',
  sagittarius: 'Sagitário', capricorn: 'Capricórnio', aquarius: 'Aquário', pisces: 'Peixes'
};

function signLabel(href, fallback) {
  const slug = String(href || '').split('#')[1];
  return SIGN_LABELS[slug] || String(fallback || '').split(/\s+/)[0] || 'Signo';
}

function escapeHtml(value) {
  const div = document.createElement('div');
  div.textContent = value == null ? '' : String(value);
  return div.innerHTML;
}

function decodeJsonBuffer(buffer) {
  const utf8 = new TextDecoder('utf-8').decode(buffer);
  return JSON.parse(utf8.includes('\uFFFD') ? new TextDecoder('iso-8859-1').decode(buffer) : utf8);
}

function splitSong(raw) {
  const text = String(raw || '').trim();
  if (!text || text === '-') return null;
  const separators = [' - ', ' – ', ' | ', ' by '];
  for (const sep of separators) {
    const index = text.indexOf(sep);
    if (index > 0) {
      return { artist: text.slice(0, index).trim(), title: text.slice(index + sep.length).trim() };
    }
  }
  return { artist: 'Rádio Positiva FM', title: text };
}

async function fetchNowPlaying() {
  try {
    const res = await fetch(`${API_URL}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = decodeJsonBuffer(await res.arrayBuffer());
    const song = splitSong(data.musica_atual);
    if (song) {
      songTitle.textContent = song.title;
      artistName.textContent = song.artist;
    }
    if (data.ouvintes_conectados) {
      listenerCount.innerHTML = `<i class="fa-solid fa-headphones"></i> ${escapeHtml(data.ouvintes_conectados)} ouvintes`;
    }
  } catch { /* API externa opcional */ }
}

function toMinutes(hhmm) {
  const [h, m] = String(hhmm || '00:00').split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

function updateOnAir() {
  const el = document.getElementById('onAirProgram');
  if (!el) return;
  const today = dayOrder[new Date().getDay()];
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();
  const item = (schedule[today] || []).find((slot) => {
    const start = toMinutes(slot.inicio);
    const end = slot.fim === '00:00' ? 1440 : toMinutes(slot.fim);
    return current >= start && current < end;
  });
  el.innerHTML = item
    ? `<i class="fa-solid fa-microphone-lines"></i> No ar: ${escapeHtml(item.programa)} · ${escapeHtml(item.inicio)} às ${escapeHtml(item.fim)}`
    : '<i class="fa-solid fa-microphone-lines"></i> No ar: Programação normal';
}

function htmlToText(value) {
  const doc = new DOMParser().parseFromString(`<body>${value || ''}</body>`, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

function newsImageFromWp(post) {
  const media = (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) || {};
  const sizes = (media.media_details && media.media_details.sizes) || {};
  const size = sizes.medium_large || sizes.large || sizes.full || {};
  return size.source_url || media.source_url || '';
}

function newsItemsFromWp(posts) {
  return (posts || []).map((post) => ({
    title: htmlToText(post.title && post.title.rendered),
    source: 'Angra dos Reis',
    link: post.link || '',
    date: post.date || '',
    image: newsImageFromWp(post)
  }));
}

function newsItemsFromRss2json(data) {
  return (data.items || []).map((item) => {
    const rawTitle = String(item.title || '').trim();
    const parts = rawTitle.split(' - ');
    const source = parts.length > 1 ? parts.pop() : (item.author || 'Google Notícias');
    return {
      title: parts.join(' - ').trim() || rawTitle,
      source,
      link: item.link || '',
      date: item.pubDate || '',
      image: item.thumbnail || (item.enclosure && item.enclosure.link) || ''
    };
  });
}

function newsItemsFromXml(doc) {
  return [...doc.querySelectorAll('item')].map((item) => {
    const rawTitle = (item.querySelector('title')?.textContent || '').trim();
    const parts = rawTitle.split(' - ');
    const source = parts.length > 1 ? parts.pop() : 'Google Notícias';
    return {
      title: parts.join(' - ').trim() || rawTitle,
      source,
      link: (item.querySelector('link')?.textContent || '').trim(),
      date: item.querySelector('pubDate')?.textContent || '',
      image: (item.querySelector('enclosure')?.getAttribute('url') || '').trim()
    };
  });
}

function formatNewsDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} · ${date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

function renderNews(items) {
  const grid = document.getElementById('newsGrid');
  if (!grid) return;
  const valid = items.filter((item) => item.title && item.link).slice(0, 12);
  if (!valid.length) {
    grid.innerHTML = `<div class="news-live-loading">Não foi possível carregar as notícias agora. <a href="${NEWS_PORTAL}" target="_blank" rel="noopener noreferrer">Ver as notícias de Angra</a>.</div>`;
    return;
  }
  grid.innerHTML = valid.map((item) => `
    <a class="news-live-card" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
      <div class="news-live-thumb${item.image ? '' : ' is-empty'}">
        ${item.image
          ? `<img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
          : '<i class="fa-solid fa-newspaper" aria-hidden="true"></i>'}
      </div>
      <div class="news-live-body">
        <span class="tag">${escapeHtml(item.source)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <span class="news-live-date">${escapeHtml(formatNewsDate(item.date))} <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    </a>`).join('');
  grid.querySelectorAll('.news-live-thumb img').forEach((img) => {
    img.addEventListener('error', () => {
      const thumb = img.closest('.news-live-thumb');
      if (!thumb) return;
      thumb.classList.add('is-empty');
      thumb.innerHTML = '<i class="fa-solid fa-newspaper" aria-hidden="true"></i>';
    });
  });
  refreshReveals();
}

async function fetchWpNews(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const posts = await res.json();
  if (!Array.isArray(posts) || !posts.length) throw new Error('sem itens');
  return newsItemsFromWp(posts);
}

let tickerSignature = null;

function renderTicker(items) {
  const track = document.getElementById('newsTickerTrack');
  const bar = document.getElementById('newsTicker');
  if (!track || !bar) return;
  const valid = (items || []).filter((item) => item.title && item.link).slice(0, 10);
  const signature = valid.map((item) => item.link).join('|');
  if (signature === tickerSignature) return;
  tickerSignature = signature;
  const group = valid.map((item, index) => `
    <a class="news-ticker-item" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">
      <span class="news-ticker-num">${index + 1}</span>
      <span class="news-ticker-title">${escapeHtml(item.title)}</span>
      ${item.source ? `<span class="news-ticker-src">${escapeHtml(item.source)}</span>` : ''}
    </a>`).join('');
  const content = group || `
    <a class="news-ticker-item" href="${NEWS_PORTAL}" target="_blank" rel="noopener noreferrer">
      <span class="news-ticker-title">Ver as notícias de Angra dos Reis no portal Rádio Costazul FM</span>
    </a>`;
  track.innerHTML = `<div class="news-ticker-group">${content}</div><div class="news-ticker-group" aria-hidden="true">${content}</div>`;
  track.style.setProperty('--ticker-duration', `${Math.max(45, valid.length * 9)}s`);
  bar.hidden = false;
  document.body.classList.add('has-ticker');
}

function sortNews(items) {
  const seen = new Set();
  return items
    .filter((item) => {
      if (!item.title || !item.link || seen.has(item.link)) return false;
      seen.add(item.link);
      return true;
    })
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
}

async function fetchRss2json(url, count) {
  const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}&count=${count || 12}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== 'ok' || !Array.isArray(data.items) || !data.items.length) throw new Error('sem itens rss2json');
  return newsItemsFromRss2json(data);
}

async function fetchNewsItems() {
  const feeds = await Promise.allSettled([
    fetchWpNews(NEWS_WP),
    fetchWpNews(NEWS_WP_ANGRA),
    fetchRss2json(NEWS_ACIDADE_RSS, 12)
  ]);
  const merged = sortNews(feeds.flatMap((result) => (result.status === 'fulfilled' ? result.value : [])));
  if (merged.length) return merged;
  try {
    return await fetchRss2json(NEWS_RSS, 12);
  } catch { /* tenta o próximo caminho */ }
  try {
    const res = await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(NEWS_RSS)}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return newsItemsFromXml(new DOMParser().parseFromString(await res.text(), 'text/xml'));
  } catch {
    return [];
  }
}

let lastNewsLoad = 0;

async function loadNews() {
  lastNewsLoad = Date.now();
  const items = await fetchNewsItems();
  renderNews(items);
  renderTicker(items);
}

function renderTabs() {
  dayTabs.innerHTML = '';
  Object.keys(schedule).forEach((day) => {
    const btn = document.createElement('button');
    btn.className = 'day-tab' + (day === activeDay ? ' active' : '');
    btn.type = 'button';
    btn.textContent = day;
    btn.addEventListener('click', () => { activeDay = day; renderTabs(); renderSchedule(); });
    dayTabs.appendChild(btn);
  });
}

function slotRange(slot) {
  const start = toMinutes(slot.inicio);
  const end = slot.fim === '00:00' ? 1440 : toMinutes(slot.fim);
  return { start, end: end <= start ? end + 1440 : end };
}

function liveSlotIndex(items, date) {
  const current = date.getHours() * 60 + date.getMinutes();
  return items.findIndex((slot) => {
    const { start, end } = slotRange(slot);
    return current >= start && current < end;
  });
}

let lastLiveKey = '';

function tickSchedule() {
  const now = new Date();
  const today = dayOrder[now.getDay()];
  const clock = document.getElementById('scheduleClock');
  if (clock) clock.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const dayEl = document.getElementById('scheduleToday');
  if (dayEl) {
    dayEl.innerHTML = activeDay === today
      ? `<i class="fa-solid fa-calendar-day"></i> Hoje · ${today}`
      : `<i class="fa-solid fa-calendar-days"></i> ${activeDay}`;
  }
  if (activeDay !== today) return;
  const items = schedule[today] || [];
  const index = liveSlotIndex(items, now);
  const key = `${today}:${index}`;
  if (key !== lastLiveKey) {
    lastLiveKey = key;
    renderSchedule();
    return;
  }
  const bar = scheduleGrid.querySelector('.schedule-progress i');
  if (bar && index >= 0) {
    const { start, end } = slotRange(items[index]);
    const current = now.getHours() * 60 + now.getMinutes();
    const progress = ((current - start) / Math.max(end - start, 1)) * 100;
    bar.style.width = `${Math.min(100, Math.max(4, progress))}%`;
  }
}

function renderSchedule() {
  const items = schedule[activeDay] || [];
  const now = new Date();
  const today = dayOrder[now.getDay()];
  const isToday = activeDay === today;
  const index = isToday ? liveSlotIndex(items, now) : -1;
  const current = now.getHours() * 60 + now.getMinutes();
  lastLiveKey = `${activeDay}:${index}`;
  scheduleGrid.innerHTML = items.map((item, i) => {
    const live = i === index;
    const { start, end } = slotRange(item);
    const progress = live ? Math.min(100, Math.max(4, ((current - start) / Math.max(end - start, 1)) * 100)) : 0;
    return `
    <article class="schedule-item${live ? ' is-live' : ''}">
      <div class="schedule-time">
        <strong>${escapeHtml(item.inicio)}</strong>
        <span>${escapeHtml(item.fim)}</span>
      </div>
      <div class="schedule-info">
        <h3>${escapeHtml(item.programa)}${live ? '<b class="onair-pill"><span class="live-dot"></span>No ar</b>' : ''}</h3>
        <p><i class="fa-solid fa-microphone-lines" aria-hidden="true"></i>${escapeHtml(item.apresentador || 'Equipe Positiva')}</p>
        ${live ? `<div class="schedule-progress"><i style="width:${progress}%"></i></div>` : ''}
      </div>
    </article>`;
  }).join('');
  refreshReveals();
  tickSchedule();
}

function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

function renderHosts() {
  hostsGrid.innerHTML = hosts.map((host, index) => {
    const media = host.foto
      ? `<img class="host-photo" src="${host.foto}" alt="${host.nome}" loading="lazy">`
      : `<div class="host-fallback" aria-hidden="true">${initials(host.nome)}</div>`;
    return `
    <article class="host-card" style="transition-delay:${index * 80}ms">
      <div class="host-media">
        ${media}
        <span class="host-badge"><i class="fa-solid fa-microphone-lines" aria-hidden="true"></i> Locutor</span>
      </div>
      <div class="host-info">
        <h3>${escapeHtml(host.nome)}</h3>
        <div class="host-programs">${(host.programas || []).map((p) => `<span>${escapeHtml(p)}</span>`).join('')}</div>
        <p>${escapeHtml(host.bio || '')}</p>
      </div>
    </article>`;
  }).join('');
  refreshReveals();
}

menuBtn.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});
mainNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

playBtn.addEventListener('click', togglePlay);
headerPlayBtn.addEventListener('click', togglePlay);
footerPlayBtn.addEventListener('click', togglePlay);
volumeRange.addEventListener('input', (e) => { audio.volume = Number(e.target.value) / 100; });
audio.volume = 0.75;
audio.addEventListener('waiting', () => { if (isPlaying) setStatus('Carregando...'); });
audio.addEventListener('playing', () => { if (isPlaying) setStatus('Transmitindo ao vivo'); });
audio.addEventListener('error', () => {
  if (!isPlaying) return;
  isPlaying = false;
  syncPlayUi(false);
  setStatus('Erro na transmissão. Tente novamente.');
});

document.getElementById('year').textContent = new Date().getFullYear();

// --- Tema claro / escuro ---
const rootEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function currentTheme() {
  return rootEl.dataset.theme === 'dark' ? 'dark' : 'light';
}

function setTheme(theme, persist) {
  rootEl.dataset.theme = theme;
  if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#090d14' : '#1d5fd1');
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro');
    themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }
  if (persist) {
    try { localStorage.setItem('positiva-theme', theme); } catch (e) { /* modo privado */ }
  }
}

setTheme(currentTheme(), false);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  });
}

// --- Navegação ativa por seção ---
const navLinks = [...mainNav.querySelectorAll('.nav-link')];
const navTargets = navLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter((item) => item.section && item.section.id !== 'inicio');

function updateActiveNav() {
  const probe = window.innerHeight * 0.33;
  let current = navLinks[0];
  navTargets.forEach((item) => {
    const rect = item.section.getBoundingClientRect();
    if (rect.top <= probe && rect.bottom > probe) current = item.link;
  });
  navLinks.forEach((link) => link.classList.toggle('active', link === current));
}

// --- Header compacto ao rolar ---
const siteHeader = document.querySelector('.site-header');
let scrollQueued = false;

function onWindowScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    updateActiveNav();
    scrollQueued = false;
  });
}

window.addEventListener('scroll', onWindowScroll, { passive: true });
onWindowScroll();

// --- Revelação suave ao rolar ---
const revealTargets = '.section-title, .hero-content, .player-box, .side-list, .news-card, .news-live-card, .host-card, .partner-card, .contact-card, .stat-box, .widget-card, .widget, .schedule-item, .about-media, .about-content, .partners-cta, .section-note';
let revealObserver = null;

if ('IntersectionObserver' in window) {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
}

function refreshReveals() {
  const viewport = window.innerHeight || 800;
  document.querySelectorAll(revealTargets).forEach((el, index) => {
    if (el.classList.contains('reveal') || el.classList.contains('is-visible')) return;
    const top = el.getBoundingClientRect().top;
    if (!revealObserver || top < viewport * 0.85) {
      el.classList.add('is-visible');
      return;
    }
    el.classList.add('reveal');
    el.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
    revealObserver.observe(el);
  });
}

refreshReveals();

renderTabs();
renderSchedule();
renderHosts();
updateOnAir();
loadNews();
fetchNowPlaying();
setInterval(fetchNowPlaying, 30000);
setInterval(updateOnAir, 60000);
setInterval(loadNews, 5 * 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && Date.now() - lastNewsLoad > 2 * 60 * 1000) loadNews();
});

// --- Widgets iBahia ---
const IBAHIA_URL = 'https://www.ibahia.com/';
const PROXIES = [
  (url) => ({ url: `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`, type: 'raw' }),
  (url) => ({ url: `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`, type: 'json' }),
  (url) => ({ url: `https://corsproxy.io/?url=${encodeURIComponent(url)}`, type: 'raw' })
];

function absIbahia(url) {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return IBAHIA_URL.replace(/\/$/, '') + (url.startsWith('/') ? url : '/' + url);
}

async function fetchIbahiaHtml() {
  for (const makeProxy of PROXIES) {
    try {
      const proxy = makeProxy(IBAHIA_URL);
      const res = await fetch(proxy.url, { cache: 'no-store' });
      if (!res.ok) continue;
      let html = '';
      if (proxy.type === 'json') {
        const json = await res.json();
        html = json.contents || '';
      } else {
        html = await res.text();
      }
      if (html && html.includes('ib-widgetHoroscopo')) return html;
    } catch { /* tenta próximo proxy */ }
  }
  throw new Error('Não foi possível carregar dados do iBahia');
}

// --- Clima de Angra dos Reis (Open-Meteo, sem chave de API) ---
const ANGRA_COORDS = { lat: -23.0067, lon: -44.3181 };
const WEATHER_CODES = {
  0: ['Céu limpo', 'fa-sun'],
  1: ['Predomínio de sol', 'fa-cloud-sun'],
  2: ['Parcialmente nublado', 'fa-cloud-sun'],
  3: ['Nublado', 'fa-cloud'],
  45: ['Neblina', 'fa-smog'],
  48: ['Neblina gelada', 'fa-smog'],
  51: ['Garoa fraca', 'fa-cloud-rain'],
  53: ['Garoa', 'fa-cloud-rain'],
  55: ['Garoa forte', 'fa-cloud-rain'],
  56: ['Garoa congelante', 'fa-cloud-rain'],
  57: ['Garoa congelante', 'fa-cloud-rain'],
  61: ['Chuva fraca', 'fa-cloud-rain'],
  63: ['Chuva', 'fa-cloud-rain'],
  65: ['Chuva forte', 'fa-cloud-showers-heavy'],
  66: ['Chuva congelante', 'fa-cloud-showers-heavy'],
  67: ['Chuva congelante', 'fa-cloud-showers-heavy'],
  71: ['Neve fraca', 'fa-snowflake'],
  73: ['Neve', 'fa-snowflake'],
  75: ['Neve forte', 'fa-snowflake'],
  80: ['Pancadas de chuva', 'fa-cloud-sun-rain'],
  81: ['Pancadas de chuva', 'fa-cloud-showers-heavy'],
  82: ['Pancadas fortes', 'fa-cloud-showers-heavy'],
  95: ['Tempestade', 'fa-cloud-bolt'],
  96: ['Tempestade com granizo', 'fa-cloud-bolt'],
  99: ['Tempestade com granizo', 'fa-cloud-bolt']
};

function weatherInfo(code, isDay) {
  const [label, icon] = WEATHER_CODES[code] || ['Tempo estável', 'fa-cloud-sun'];
  const nightClear = isDay === 0 && (code === 0 || code === 1);
  return { label, icon: nightClear ? 'fa-moon' : icon };
}

function climaCardHead() {
  return '<div class="widget-card-head"><span><i class="fa-solid fa-cloud-sun" aria-hidden="true"></i> Clima</span><small><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Angra dos Reis, RJ</small></div>';
}

function roundOr(value, suffix) {
  return Number.isFinite(value) ? `${Math.round(value)}${suffix || ''}` : `--${suffix || ''}`;
}

const CLIMA_CACHE_KEY = 'positiva-clima-angra-v1';

function renderClima(el, data, stale) {
  const current = data.current || {};
  const daily = data.daily || {};
  const nowInfo = weatherInfo(current.weather_code, current.is_day);
  const days = (daily.time || []).map((iso, i) => {
    const date = new Date(`${iso}T12:00:00`);
    const info = weatherInfo((daily.weather_code || [])[i], 1);
    return {
      name: i === 0 ? 'Hoje' : date.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
      icon: info.icon,
      max: (daily.temperature_2m_max || [])[i],
      min: (daily.temperature_2m_min || [])[i]
    };
  }).filter((d) => Number.isFinite(d.max) && Number.isFinite(d.min));
  if (!days.length) throw new Error('sem previsão');
  const low = Math.min(...days.map((d) => d.min));
  const high = Math.max(...days.map((d) => d.max));
  const span = Math.max(high - low, 1);
  const staleNote = stale ? '<p class="section-note" style="margin-top:.6rem">Mostrando última atualização salva.</p>' : '';
  el.innerHTML = `
    ${climaCardHead()}
    <div class="clima-now">
      <div class="clima-now-icon"><i class="fa-solid ${nowInfo.icon}" aria-hidden="true"></i></div>
      <div class="clima-now-temp">${roundOr(current.temperature_2m)}<span>°C</span></div>
      <p class="clima-now-label">${nowInfo.label}</p>
    </div>
    <div class="clima-chips">
      <span><i class="fa-solid fa-temperature-half" aria-hidden="true"></i> Sensação ${roundOr(current.apparent_temperature, '°')}</span>
      <span><i class="fa-solid fa-droplet" aria-hidden="true"></i> ${roundOr(current.relative_humidity_2m, '%')}</span>
      <span><i class="fa-solid fa-wind" aria-hidden="true"></i> ${roundOr(current.wind_speed_10m, ' km/h')}</span>
    </div>
    <div class="clima-days">${days.map((d) => {
      const left = ((d.min - low) / span) * 100;
      const width = Math.max(((d.max - d.min) / span) * 100, 10);
      return `<div class="clima-day">
        <span class="clima-day-name">${d.name}</span>
        <i class="fa-solid ${d.icon}" aria-hidden="true"></i>
        <span class="clima-bar"><i style="left:${left}%;width:${width}%"></i></span>
        <span class="clima-day-max">${roundOr(d.max, '°')}</span>
        <span class="clima-day-min">${roundOr(d.min, '°')}</span>
      </div>`;
    }).join('')}</div>
    ${staleNote}
  `;
}

async function fetchClimaData() {
  const params = new URLSearchParams({
    latitude: ANGRA_COORDS.lat,
    longitude: ANGRA_COORDS.lon,
    current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    timezone: 'America/Sao_Paulo',
    forecast_days: '6'
  });
  const url = `https://api.open-meteo.com/v1/forecast?${params}`;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt === 1) throw err;
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
  }
  throw new Error('Falha ao carregar clima');
}

function normalizeWttr(data) {
  const current = (data.current_condition && data.current_condition[0]) || {};
  const rawHour = Number(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo', hour: 'numeric', hour12: false }));
  const hour = rawHour === 24 ? 0 : rawHour;
  const isDay = hour >= 6 && hour < 18 ? 1 : 0;
  const daily = Array.isArray(data.weather) ? data.weather : [];
  return {
    current: {
      temperature_2m: Number(current.temp_C),
      relative_humidity_2m: Number(current.humidity),
      apparent_temperature: Number(current.FeelsLikeC),
      is_day: isDay,
      weather_code: Number(current.weatherCode),
      wind_speed_10m: Number(current.windspeedKmph)
    },
    daily: {
      time: daily.map((d) => d.date),
      weather_code: daily.map((d) => Number((d.hourly && d.hourly[4] && d.hourly[4].weatherCode) || 0)),
      temperature_2m_max: daily.map((d) => Number(d.maxtempC)),
      temperature_2m_min: daily.map((d) => Number(d.mintempC))
    }
  };
}

async function fetchClimaWttr() {
  const res = await fetch('https://wttr.in/Angra+dos+Reis?format=j1', { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return normalizeWttr(await res.json());
}

async function loadClima() {
  const el = document.getElementById('widgetClima');
  if (!el) return;
  try {
    const data = await fetchClimaData();
    renderClima(el, data, false);
    try { localStorage.setItem(CLIMA_CACHE_KEY, JSON.stringify(data)); } catch { /* storage indisponível */ }
    return;
  } catch { /* tenta fallback */ }

  try {
    const data = await fetchClimaWttr();
    renderClima(el, data, false);
    try { localStorage.setItem(CLIMA_CACHE_KEY, JSON.stringify(data)); } catch { /* storage indisponível */ }
    return;
  } catch { /* tenta cache */ }

  try {
    const cached = JSON.parse(localStorage.getItem(CLIMA_CACHE_KEY) || 'null');
    if (cached) { renderClima(el, cached, true); return; }
  } catch { /* cache inválido */ }
  el.innerHTML = `${climaCardHead()}<div class="widget-loading">Não foi possível carregar o clima de Angra agora. Tente novamente em instantes.</div>`;
}

/* --- Mercado: câmbio, Bitcoin, bolsas e FIIs --- */
const CURRENCY_URL = 'https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,ARS-BRL,BTC-BRL';
const B3_URL = 'https://cotacao.b3.com.br/mds/api/v1/DailyFluctuationHistory/';
const INDICES = [
  { ticker: 'IBOV', nome: 'Ibovespa', icon: 'fa-solid fa-arrow-trend-up' },
  { ticker: 'IFIX', nome: 'IFIX', icon: 'fa-solid fa-building' }
];
const CURRENCY_ROWS = [
  { key: 'USDBRL', nome: 'Dólar' },
  { key: 'EURBRL', nome: 'Euro' },
  { key: 'ARSBRL', nome: 'Peso' },
  { key: 'BTCBRL', nome: 'Bitcoin' }
];

function moneyValue(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  const digits = n >= 1000 ? 0 : n >= 1 ? 2 : 4;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function pctValue(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return `${n > 0 ? '+' : ''}${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

function pointsValue(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return `${Math.round(n).toLocaleString('pt-BR')} pts`;
}

function marketItem({ nome, icon, valor, variacao }) {
  const n = Number(variacao);
  const down = Number.isFinite(n) && n < 0;
  return `<div class="moeda-item">
    <span class="moeda-name"><i class="${icon}" aria-hidden="true"></i>${nome}</span>
    <span class="moeda-value">${valor}</span>
    <span class="moeda-var ${down ? 'down' : 'up'}">${pctValue(n)}</span>
  </div>`;
}

function marketHead(title, icon, small) {
  return `<div class="widget-card-head"><span><i class="fa-solid ${icon}" aria-hidden="true"></i> ${title}</span><small><i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i> ${small}</small></div>`;
}

function clockStamp() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

async function loadMoedas() {
  const el = document.getElementById('widgetMoedas');
  if (!el) return;
  try {
    const res = await fetch(CURRENCY_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error('câmbio');
    const data = await res.json();
    const rows = CURRENCY_ROWS.map(({ key, nome }) => {
      const quote = data[key];
      return quote ? marketItem({ nome, icon: currencyIcon(nome), valor: moneyValue(quote.bid), variacao: quote.pctChange }) : '';
    }).filter(Boolean);
    if (!rows.length) throw new Error('sem cotação');
    el.innerHTML = `${marketHead('Moedas', 'fa-coins', clockStamp())}
      <div class="moeda-list">${rows.join('')}</div>
      <p class="widget-note">Câmbio e Bitcoin atualizados automaticamente a cada 1 minuto.</p>`;
  } catch {
    if (el.querySelector('.widget-loading')) {
      el.innerHTML = `${marketHead('Moedas', 'fa-coins', 'indisponível')}<div class="widget-loading">Não foi possível carregar as cotações agora.</div>`;
    }
  }
}

async function fetchB3(ticker) {
  const res = await fetch(`${B3_URL}${ticker}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`B3 ${ticker}`);
  const data = await res.json();
  const quotes = data?.TradgFlr?.scty?.lstQtn || [];
  const last = quotes[quotes.length - 1];
  if (!last) throw new Error(`sem cotação ${ticker}`);
  return last;
}

async function fetchIndices() {
  const results = await Promise.allSettled(INDICES.map((item) => fetchB3(item.ticker)));
  return results.map((result, index) => result.status === 'fulfilled'
    ? marketItem({
      nome: INDICES[index].nome,
      icon: INDICES[index].icon,
      valor: pointsValue(result.value.closPric),
      variacao: result.value.prcFlcn
    })
    : '').filter(Boolean);
}

async function fetchFii() {
  const last = await fetchB3('MXRF11');
  return [marketItem({ nome: 'MXRF11', icon: 'fa-solid fa-file-invoice-dollar', valor: moneyValue(last.closPric), variacao: last.prcFlcn })];
}

async function loadBolsas() {
  const el = document.getElementById('widgetBolsas');
  if (!el) return;
  try {
    const [indices, fii] = await Promise.allSettled([fetchIndices(), fetchFii()]);
    const rows = [];
    if (indices.status === 'fulfilled') rows.push(...indices.value);
    if (fii.status === 'fulfilled') rows.push(...fii.value);
    if (!rows.length) throw new Error('sem dados');
    el.innerHTML = `${marketHead('Bolsas & FIIs', 'fa-chart-line', `B3 · ${clockStamp()}`)}
      <div class="moeda-list">${rows.join('')}</div>
      <p class="widget-note">Índices e FII com atualização automática a cada 3 minutos.</p>`;
  } catch {
    if (el.querySelector('.widget-loading')) {
      el.innerHTML = `${marketHead('Bolsas & FIIs', 'fa-chart-line', 'indisponível')}<div class="widget-loading">Não foi possível carregar o mercado agora.</div>`;
    }
  }
}

const BICHO_URL = 'https://api.pontodobicho.com/bets/jb/results';
const BICHO_ESTADO = 'RJ';
const BICHO_ANIMAIS = ['Avestruz', 'Águia', 'Burro', 'Borboleta', 'Cachorro', 'Cabra', 'Carneiro', 'Camelo', 'Cobra', 'Coelho', 'Cavalo', 'Elefante', 'Galo', 'Gato', 'Jacaré', 'Leão', 'Macaco', 'Porco', 'Pavão', 'Peru', 'Touro', 'Tigre', 'Urso', 'Veado', 'Vaca'];
let loteriasData = [];
let bichoData = null;
let bichoStamp = 0;
let bichoDialog = null;
const bichoCache = new Map();

function bichoAnimal(milhar) {
  let dezena = parseInt(String(milhar).slice(-2), 10);
  if (!Number.isFinite(dezena)) return '';
  if (dezena === 0) dezena = 100;
  return BICHO_ANIMAIS[Math.ceil(dezena / 4) - 1] || '';
}

function loteriaItemHtml(i) {
  if (i.tipo === 'bicho') {
    return `<div class="loteria-item loteria-bicho" role="button" tabindex="0" aria-haspopup="dialog">
        <h3>${escapeHtml(i.nome)}</h3>
        <ul class="bicho-list">${(i.extracao || []).map(e => `<li><span class="bicho-hora">${escapeHtml(e.nome)}</span><strong class="bicho-milhar">${escapeHtml(e.milhar)}</strong><span class="bicho-animal">${escapeHtml(e.bicho)}</span></li>`).join('')}</ul>
        <p>${i.concurso || ''}</p>
        <span class="bicho-open">Ver todos os horários <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></span>
      </div>`;
  }
  return `<div class="loteria-item">
        <h3>${i.nome}</h3>
        <div class="loteria-nums">${(i.nums || []).map(n => `<span>${n}</span>`).join('')}</div>
        <p>${i.concurso || ''}</p>
      </div>`;
}

function renderLoteriasList() {
  const el = document.getElementById('widgetLoterias');
  if (!el) return;
  const items = [...(bichoData ? [bichoData] : []), ...loteriasData];
  if (!items.length) {
    el.innerHTML = '<div class="widget-card-head"><span>Loterias</span><small>Indisponível</small></div><div class="widget-loading">Não foi possível carregar.</div>';
    return;
  }
  el.innerHTML = `
    <div class="widget-card-head"><span><i class="fa-solid fa-ticket" aria-hidden="true"></i> Loterias</span><small>Resultados</small></div>
    <div class="loterias-wrap">${items.map(loteriaItemHtml).join('')}</div>
    <p class="widget-note">Caixa via iBahia · Jogo do Bicho (RJ) via Ponto do Bicho.</p>
  `;
}

function renderLoterias(doc) {
  const slides = [...doc.querySelectorAll('.ib-loterias .splide__slide')];
  if (!slides.length) return;
  loteriasData = slides.map((s) => {
    const nome = s.querySelector('h2')?.textContent?.trim() || 'Loteria';
    const nums = [...s.querySelectorAll('.numeros span')].map(n => n.textContent.trim());
    const concurso = s.querySelector('h3')?.textContent?.trim() || '';
    return { nome, nums, concurso };
  }).filter(i => !/lotomania/i.test(i.nome));
  renderLoteriasList();
}

function bichoDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function bichoDateFromIso(iso) {
  const [y, m, d] = String(iso || '').split('-').map(Number);
  return y && m && d ? new Date(y, m - 1, d) : new Date();
}

async function fetchBichoDia(date) {
  const cached = bichoCache.get(date);
  if (cached && Date.now() - cached.at < 5 * 60 * 1000) return cached.data;
  const res = await fetch(`${BICHO_URL}?state=${BICHO_ESTADO}&date=${date}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`bicho ${res.status}`);
  const json = await res.json();
  const data = (json.data || []).filter(l => Array.isArray(l.places) && l.places.length);
  bichoCache.set(date, { at: Date.now(), data });
  return data;
}

function bichoItemFrom(dia, extracoes) {
  return {
    tipo: 'bicho',
    nome: 'Jogo do Bicho',
    date: bichoDateStr(dia),
    concurso: `Rio de Janeiro · ${dia.toLocaleDateString('pt-BR')}`,
    extracao: extracoes.map(l => ({
      nome: String(l.lotteryName || '').replace(/-RIO\b/i, '').trim(),
      milhar: String(l.places[0]).padStart(4, '0'),
      bicho: bichoAnimal(l.places[0])
    }))
  };
}

async function loadBicho() {
  if (Date.now() - bichoStamp < 60 * 1000) return;
  const hoje = new Date();
  for (let i = 0; i < 4; i++) {
    const dia = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - i);
    try {
      const extracoes = await fetchBichoDia(bichoDateStr(dia));
      if (!extracoes.length) continue;
      bichoData = bichoItemFrom(dia, extracoes);
      bichoStamp = Date.now();
      renderLoteriasList();
      return;
    } catch (err) { /* tenta o dia anterior */ }
  }
}

function bichoPremiosHtml(places) {
  return places.slice(0, 6).map((p, i) => `<span class="bicho-premio"><b>${i + 1}º</b> ${escapeHtml(String(p))} <em>${escapeHtml(bichoAnimal(p))}</em></span>`).join('');
}

function initBichoDialog() {
  bichoDialog = document.getElementById('bichoDialog');
  if (!bichoDialog) return;
  document.getElementById('bichoClose').addEventListener('click', () => bichoDialog.close());
  document.getElementById('bichoDate').addEventListener('change', (event) => {
    if (event.target.value) renderBichoDialog(bichoDateFromIso(event.target.value));
  });
  document.getElementById('bichoToday').addEventListener('click', () => renderBichoDialog(new Date()));
  bichoDialog.addEventListener('click', (event) => {
    if (event.target === bichoDialog) bichoDialog.close();
  });
}

async function renderBichoDialog(dia) {
  const status = document.getElementById('bichoStatus');
  const list = document.getElementById('bichoList');
  const input = document.getElementById('bichoDate');
  const hoje = new Date();
  input.max = bichoDateStr(hoje);
  input.value = bichoDateStr(dia);
  status.textContent = 'Buscando resultados...';
  list.innerHTML = '';
  try {
    let extracoes = await fetchBichoDia(bichoDateStr(dia));
    let dataRef = dia;
    if (!extracoes.length && bichoDateStr(dia) === bichoDateStr(hoje)) {
      for (let i = 1; i < 4 && !extracoes.length; i++) {
        const anterior = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - i);
        extracoes = await fetchBichoDia(bichoDateStr(anterior));
        dataRef = anterior;
      }
      if (extracoes.length) input.value = bichoDateStr(dataRef);
    }
    if (!extracoes.length) {
      status.textContent = 'Sem resultados para este dia.';
      return;
    }
    status.textContent = `${extracoes.length} ${extracoes.length === 1 ? 'extração' : 'extrações'} · ${dataRef.toLocaleDateString('pt-BR')}`;
    list.innerHTML = extracoes.map(l => `
      <article class="bicho-extra">
        <h3>${escapeHtml(String(l.lotteryName || ''))}</h3>
        <div class="bicho-premios">${bichoPremiosHtml(l.places)}</div>
      </article>`).join('');
  } catch (err) {
    status.textContent = 'Não foi possível buscar os resultados agora. Tente novamente.';
  }
}

function openBichoDialog() {
  if (!bichoDialog) initBichoDialog();
  if (!bichoDialog) return;
  if (typeof bichoDialog.showModal === 'function' && !bichoDialog.open) bichoDialog.showModal();
  renderBichoDialog(bichoData && bichoData.date ? bichoDateFromIso(bichoData.date) : new Date());
}

function renderHoroscopo(doc) {
  const el = document.getElementById('widgetHoroscopo');
  const links = [...doc.querySelectorAll('.ib-widgetHoroscopo .signos a')];
  if (!links.length) { el.innerHTML = '<div class="widget-card-head"><span><i class="fa-solid fa-star" aria-hidden="true"></i> Horóscopo</span><small>Indisponível</small></div><div class="widget-loading">Não foi possível carregar.</div>'; return; }
  const items = links.map((a) => {
    const href = absIbahia(a.getAttribute('href') || '/horoscopo');
    const nome = signLabel(href, a.querySelector('p')?.textContent?.trim() || a.textContent.trim());
    const img = a.querySelector('img');
    const src = img ? absIbahia(img.getAttribute('src')) : '';
    return { nome, src, href };
  });
  el.innerHTML = `
    <div class="widget-card-head"><span><i class="fa-solid fa-star" aria-hidden="true"></i> Horóscopo</span><small>Qual é o seu signo?</small></div>
    <div class="horoscopo-grid">${items.map(i => `
      <a class="horoscopo-item" href="${i.href}" target="_blank" rel="noopener noreferrer">
        ${i.src ? `<img src="${i.src}" alt="${i.nome}" loading="lazy">` : `<span class="signo-fallback">${i.nome.slice(0,2)}</span>`}
        <span>${i.nome}</span>
      </a>`).join('')}</div>
  `;
}

function renderMoedasData(m) {
  const el = document.getElementById('widgetMoedas');
  el.innerHTML = `
    <div class="widget-card-head"><span><i class="fa-solid fa-coins" aria-hidden="true"></i> Moedas</span><small>${m.date || 'Hoje'}</small></div>
    <div class="moeda-list">${(m.items||[]).map(i => {
      const down = String(i.variacao).trim().startsWith('-');
      const val = String(i.variacao).replace(/^\+/, '');
      return `<div class="moeda-item"><span class="moeda-name"><i class="${currencyIcon(i.name)}" aria-hidden="true"></i>${i.name}</span><span class="moeda-value">${i.value}</span><span class="moeda-var ${down ? 'down' : 'up'}">${down ? '' : '+'}${val}</span></div>`;
    }).join('')}</div>
  `;
}

function renderLoteriasData(items) {
  const list = items || [];
  loteriasData = list.filter(i => i.tipo !== 'bicho' && !/lotomania/i.test(i.nome || ''));
  if (!bichoData) bichoData = list.find(i => i.tipo === 'bicho') || null;
  renderLoteriasList();
}

function renderHoroscopoData(items) {
  const el = document.getElementById('widgetHoroscopo');
  el.innerHTML = `
    <div class="widget-card-head"><span><i class="fa-solid fa-star" aria-hidden="true"></i> Horóscopo</span><small>Qual é o seu signo?</small></div>
    <div class="horoscopo-grid">${items.map((i) => {
      const nome = signLabel(i.href, i.nome);
      return `
      <a class="horoscopo-item" href="${i.href}" target="_blank" rel="noopener noreferrer">
        ${i.src ? `<img src="${i.src}" alt="${nome}" loading="lazy">` : `<span class="signo-fallback">${nome.slice(0, 2)}</span>`}
        <span>${nome}</span>
      </a>`;
    }).join('')}</div>
  `;
}

async function fetchTextWithProxies(url, checkFn) {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      if (!checkFn || checkFn(text)) return text;
    }
  } catch { /* tenta proxy */ }
  for (const makeProxy of PROXIES) {
    try {
      const proxy = makeProxy(url);
      const res = await fetch(proxy.url, { cache: 'no-store' });
      if (!res.ok) continue;
      let text = '';
      if (proxy.type === 'json') {
        const json = await res.json();
        text = json.contents || '';
      } else {
        text = await res.text();
      }
      if (text && (!checkFn || checkFn(text))) return text;
    } catch { /* tenta próximo proxy */ }
  }
  throw new Error(`fetch ${url}`);
}

async function fetchCaixaJson(loteria) {
  const url = `https://servicebus2.caixa.gov.br/portaldeloterias/api/${loteria}`;
  const text = await fetchTextWithProxies(url, (t) => t.includes('listaDezenas'));
  return JSON.parse(text);
}

function parseSomatematicaConcurso(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const strongs = [...doc.querySelectorAll('strong')];
  const concursoEl = strongs.find((el) => /Concurso\s+\d+\s+\(de\s+\d{2}\/\d{2}\/\d{4}\)/i.test(el.textContent || ''));
  if (!concursoEl) return null;
  const m = (concursoEl.textContent || '').match(/Concurso\s+(\d+)\s+\(de\s+(\d{2}\/\d{2}\/\d{4})\)/i);
  if (!m) return null;
  return { numero: m[1], data: m[2], concursoEl };
}

async function fetchSomatematicaLotofacil() {
  const html = await fetchTextWithProxies('https://www.somatematica.com.br/lotofacil.php', (t) => t.includes('Concurso'));
  const info = parseSomatematicaConcurso(html);
  if (!info) throw new Error('lotofacil parse');
  const td = info.concursoEl.closest('tr')?.nextElementSibling;
  const nums = (td?.textContent || '').match(/\b\d{2}\b/g) || [];
  if (nums.length < 15) throw new Error('lotofacil nums');
  return { nome: 'Lotofácil', concurso: `Concurso ${info.numero} • ${info.data}`, nums: nums.slice(0, 15) };
}

async function fetchSomatematicaMega() {
  const html = await fetchTextWithProxies('https://www.somatematica.com.br/megasena.php', (t) => t.includes('Concurso'));
  const info = parseSomatematicaConcurso(html);
  if (!info) throw new Error('megasena parse');
  const table = info.concursoEl.closest('table');
  const nums = [...(table?.querySelectorAll('td div') || [])]
    .map((el) => (el.textContent || '').trim())
    .filter((t) => /^\d{2}$/.test(t));
  if (nums.length < 6) throw new Error('megasena nums');
  return { nome: 'Mega-sena', concurso: `Concurso ${info.numero} • ${info.data}`, nums: nums.slice(0, 6) };
}

async function loadCaixaLoterias() {
  const [mega, lotofacil] = await Promise.all([
    fetchCaixaJson('megasena').then((d) => (d && d.listaDezenas ? { nome: 'Mega-sena', concurso: `Concurso ${d.numero} • ${d.dataApuracao}`, nums: d.listaDezenas } : null)).catch(() => fetchSomatematicaMega().catch(() => null)),
    fetchCaixaJson('lotofacil').then((d) => (d && d.listaDezenas ? { nome: 'Lotofácil', concurso: `Concurso ${d.numero} • ${d.dataApuracao}`, nums: d.listaDezenas } : null)).catch(() => fetchSomatematicaLotofacil().catch(() => null))
  ]);
  const items = [mega, lotofacil].filter(Boolean);
  if (items.length) renderLoteriasData(items);
}

function renderSnapshot() {
  const d = window.IBAHIA_WIDGETS;
  if (!d) return false;
  if (d.moedas && d.moedas.items && d.moedas.items.length) renderMoedasData(d.moedas);
  if (d.loterias && d.loterias.length) renderLoteriasData(d.loterias);
  if (d.horoscopo && d.horoscopo.length) renderHoroscopoData(d.horoscopo);
  return true;
}

async function loadIbahiaWidgets() {
  try {
    const html = await fetchIbahiaHtml();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    renderLoterias(doc);
    renderHoroscopo(doc);
  } catch (err) {
    const hasSnapshot = renderSnapshot();
    if (!hasSnapshot) {
      ['widgetLoterias','widgetHoroscopo'].forEach((id) => {
        const el = document.getElementById(id);
        const title = {widgetLoterias:'Loterias',widgetHoroscopo:'Horóscopo'}[id];
        el.innerHTML = `<div class="widget-card-head"><span>${title}</span><small>Indisponível</small></div><div class="widget-loading">Não foi possível carregar do iBahia agora. ${err.message}</div>`;
      });
    }
  }
}

renderSnapshot();
loadClima();
loadMoedas();
loadBolsas();
loadBicho();
loadCaixaLoterias();
loadIbahiaWidgets();
setInterval(loadClima, 10 * 60 * 1000);
setInterval(loadMoedas, 60 * 1000);
setInterval(loadBolsas, 3 * 60 * 1000);
setInterval(loadCaixaLoterias, 5 * 60 * 1000);
setInterval(loadIbahiaWidgets, 5 * 60 * 1000);
setInterval(loadBicho, 5 * 60 * 1000);
setInterval(tickSchedule, 15000);

initBichoDialog();
const bichoWidget = document.getElementById('widgetLoterias');
if (bichoWidget) {
  bichoWidget.addEventListener('click', (event) => {
    if (event.target.closest('.loteria-bicho')) openBichoDialog();
  });
  bichoWidget.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.closest('.loteria-bicho')) {
      event.preventDefault();
      openBichoDialog();
    }
  });
}

function initScheduleToggle() {
  const button = document.getElementById('scheduleToggle');
  const body = document.getElementById('scheduleBody');
  if (!button || !body) return;
  const title = button.closest('.section-title');
  const label = button.querySelector('.schedule-toggle-label');
  const setOpen = (open) => {
    body.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = open ? 'Recolher grade' : 'Ver grade completa';
    if (title) title.classList.toggle('is-open', open);
    if (open) renderSchedule();
  };
  const toggle = () => setOpen(body.hidden);
  button.addEventListener('click', (event) => { event.stopPropagation(); toggle(); });
  if (title) {
    title.addEventListener('click', (event) => {
      if (event.target.closest('#scheduleToggle')) return;
      toggle();
    });
  }
  setOpen(false);
}

initScheduleToggle();
