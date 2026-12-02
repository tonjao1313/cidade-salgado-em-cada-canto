import './style.css';
import { categories, contents, filterContents, getContent } from './lib/catalog';
import { getMapPoints } from './lib/map';
import type { Category, Content } from './types';

type Filter = Category | 'todas';
const main = document.querySelector<HTMLElement>('main')!;
const nav = document.querySelector<HTMLElement>('#main-nav')!;
const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
let currentCategory: Filter = 'todas';
let currentQuery = '';
const cityMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Salgado%2C%20Sergipe%2C%20Brasil';
const projectContact = {
  name: 'Antonio Fontes',
  email: 'antonio.fontes078@gmail.com',
  phone: '(79) 99630-3965',
  phoneLink: 'tel:+5579996303965',
};
const projectDetails = {
  institution: 'Instituto Federal de Educação, Ciência e Tecnologia de Sergipe - Campus Lagarto',
  teacher: 'Rosana Rocha',
  students: ['Jader Santana', 'Antonio Fontes', 'Eric Nascimento'],
  roles: [
    ['Gerência do Projeto', 'Antonio Fontes'],
    ['Desenvolvimento', 'Antonio Fontes'],
    ['Design e Acessibilidade', 'Eric Nascimento'],
    ['Pesquisa e Conteúdo', 'Jader Santana'],
  ],
};

const escape = (value: string): string => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]!));
const categoryLabel = (id: Category): string => categories.find((category) => category.id === id)!.label;

function formatParagraph(value: string): string {
  // Escapa HTML antes de aplicar apenas o negrito marcado com ** no texto.
  return escape(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}

function icon(name: string, className = ''): string {
  const paths: Record<string, string> = {
    historia: '<path d="M4 10h24L16 3 4 10Zm3 3v14m6-14v14m6-14v14m6-14v14M3 29h26"/>',
    cultura: '<path d="M5 5v10l5-3 5 3V5m2 0v10l5-3 5 3V5M3 5h26M5 22c4-5 8 5 12 0s8 5 10 0"/>',
    gastronomia: '<path d="M6 16h20v6a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8v-6Zm-3 0h26M11 10c-4-4 4-5 0-9m10 9c-4-4 4-5 0-9"/>',
    turismo: '<path d="M2 19c5-6 9 6 14 0s9 6 14 0M2 26c5-6 9 6 14 0s9 6 14 0"/><circle cx="16" cy="8" r="5"/>',
    'memoria-local': '<path d="M16 8C11 4 6 4 2 5v22c5-1 10-1 14 3 4-4 9-4 14-3V5c-4-1-9-1-14 3Zm0 0v22M6 11h5m-5 6h5m10-6h5m-5 6h5"/>',
    camera: '<path d="M3 10h7l3-5h6l3 5h7v18H3V10Z"/><circle cx="16" cy="19" r="6"/>',
    search: '<circle cx="13" cy="13" r="9"/><path d="m20 20 9 9"/>',
    map: '<path d="m2 7 9-4 10 4 9-4v23l-9 4-10-4-9 4V7Zm9-4v23M21 7v23"/>',
    pin: '<path d="M27 13c0 9-11 18-11 18S5 22 5 13a11 11 0 0 1 22 0Z"/><circle cx="16" cy="13" r="4"/>',
    mail: '<rect x="3" y="7" width="26" height="20" rx="3"/><path d="m4 9 12 9L28 9"/>',
    phone: '<path d="M7 3h6l2 7-4 3a23 23 0 0 0 8 8l3-4 7 2v6a5 5 0 0 1-5 5C12 29 3 20 2 8a5 5 0 0 1 5-5Z"/>',
  };
  return `<svg class="icon ${className}" viewBox="0 0 32 34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] ?? paths.camera}</svg>`;
}



function categoryArtwork(item: Content): string {
  return `<div class="placeholder-art" aria-hidden="true">${icon(item.category)}<span class="art-line"></span><span class="art-circle"></span></div><span class="photo-label">${escape(categoryLabel(item.category))}</span>`;
}

function hasPublishedText(value: string | null | undefined): value is string {
  if (!value?.trim()) return false;
  return !/pendente|a confirmar|a preencher|a produzir|a verificar|a informar|a identificar|não informad|não divulgad|em preparação|serão confirmad|será preenchid|texto fornecido para o projeto/i.test(value);
}

function media(item: Content, large = false): string {
  const path = item.image?.src;
  const safePath = path?.startsWith('fotos/') && !path.includes('..') && !/[\\?#]/.test(path);
  if (large && !safePath) return '';
  const credit = hasPublishedText(item.image?.author)
    ? `<span class="photo-credit">Foto: ${escape(item.image.author)}</span>`
    : '';
  const visual = safePath && item.image
    ? `<img data-photo="${escape(item.id)}" src="${escape(`${import.meta.env.BASE_URL}${path}`)}" alt="${escape(item.image.alt)}" ${large ? '' : 'loading="lazy"'} />${credit}`
    : categoryArtwork(item);
  const label = item.image?.historical ? '<span class="media-label">Imagem histórica</span>' : '';
  return `<div class="card-visual visual-${item.category}${item.image?.fit === 'contain' ? ' image-contain' : ''}${large ? ' visual-large' : ''}">${label}${visual}</div>`;
}

function storyPhotos(item: Content): NonNullable<Content['image']>[] {
  return [item.image, ...(item.gallery ?? [])].filter((photo): photo is NonNullable<Content['image']> => {
    if (!photo || !Number.isInteger(photo.afterParagraph)) return false;
    return photo.afterParagraph! >= 1 && photo.afterParagraph! <= item.body.length
      && photo.src.startsWith('fotos/') && !photo.src.includes('..') && !/[\\?#]/.test(photo.src);
  });
}

function cardCover(item: Content): string {
  const photos = storyPhotos(item);
  if (photos.length < 2) return media(item);
  return `<div class="card-cover-pair">${photos.slice(0, 2).map((photo) => media({ ...item, image: photo })).join('')}</div>`;
}

function storyBody(item: Content): string {
  const photos = storyPhotos(item);
  return item.body.map((paragraph, index) => {
    if (!paragraph.trim()) return '';
    const attached = photos.filter((photo) => photo.afterParagraph === index + 1);
    const headings = attached.filter((photo) => photo.sectionTitle).map((photo) => `<h2>${escape(photo.sectionTitle!)}</h2>`).join('');
    return `${headings}<p>${formatParagraph(paragraph)}</p>${attached.map((photo) => `<figure class="story-photo">${media({ ...item, image: photo }, true)}<figcaption>${escape(photo.caption || photo.alt)}</figcaption></figure>`).join('')}`;
  }).join('');
}

function card(item: Content): string {
  return `<article class="place-card"><a class="card-link" href="#/conteudo/${encodeURIComponent(item.id)}">${cardCover(item)}<div class="card-copy"><span class="eyebrow category-label">${escape(categoryLabel(item.category))}</span><h3>${escape(item.title)}</h3><p>${escape(item.summary)}</p><span class="card-bottom"><span>${icon('pin')} Salgado · SE</span><span class="card-detail">Ver detalhes</span></span></div></a></article>`;
}

function catalog(category: Filter = 'todas'): string {
  currentCategory = category;
  currentQuery = '';
  return `<section class="catalog-section container" aria-labelledby="catalog-title"><div class="section-heading"><div><span class="eyebrow">Lugares, saberes e histórias</span><h2 id="catalog-title">Encontre o seu próximo canto.</h2></div><p>Três formas de olhar para a mesma cidade.<br>Escolha uma categoria e comece a explorar.</p></div>
    <form class="search-form" role="search"><label class="sr-only" for="catalog-search">Buscar no catálogo</label>${icon('search')}<input id="catalog-search" type="search" placeholder="Busque um lugar, uma tradição, uma história…" autocomplete="off" /><button class="search-reset" type="button" hidden>Limpar busca</button></form>
    <div class="filters" role="group" aria-label="Filtrar por categoria"><button class="filter-chip" data-category="todas" aria-pressed="${category === 'todas'}">Todos os cantos</button>${categories.map((item) => `<button class="filter-chip" data-category="${item.id}" aria-pressed="${category === item.id}">${icon(item.id)}${escape(item.label)}</button>`).join('')}</div>
    <div class="results-bar"><p id="results-count" role="status" aria-live="polite" aria-atomic="true"></p><span>Acervo de Salgado</span></div><div class="cards-grid" id="catalog-results"></div></section>`;
}

function mapSection(full = false): string {
  return `<section class="map-section ${full ? 'map-full' : ''} container" aria-labelledby="map-title"><div class="map-copy"><span class="eyebrow">Onde encontrar</span><h2 id="map-title">Cada canto,<br>no seu lugar.</h2><p>Localize Salgado, em Sergipe, e explore a cidade a partir do Google Maps.</p><p class="map-note">O link abre a localização do município em uma nova aba.</p></div><div class="municipal-map"><a class="municipal-map-link" href="${escape(cityMapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ver a localização de Salgado, Sergipe, no Google Maps (abre em nova aba)"><img class="municipal-map-outline" src="${import.meta.env.BASE_URL}fotos/Contorno%20Municipal%20Vermelho%20Claro.png" width="1120" height="1404" alt="Contorno do município de Salgado em vermelho claro" loading="lazy" /><span class="municipal-map-copy">${icon('pin')}<strong class="municipal-map-name">Salgado, Sergipe</strong></span></a></div></section>`;
}

function featuredSection(): string {
  const spotlight = getContent('ecoparque-timbo');
  if (!spotlight) return '';
  const spotlightPhoto = spotlight.gallery?.find((photo) => photo.src.endsWith('ecoparque-timbo-6.jpg')) ?? spotlight.image;
  const sidePlaces = ['estacao-ferroviaria', 'aguas-e-lazer', 'praca-e-cotidiano']
    .map((id) => getContent(id))
    .filter((item): item is Content => item !== undefined);
  return `<section class="featured-section" aria-labelledby="featured-title"><div class="container"><div class="section-heading"><div><span class="eyebrow">De perto, é ainda mais bonito</span><h2 id="featured-title">Seu próximo passeio<br>começa em Salgado.</h2></div><p>Águas, paisagens e histórias.<br>Escolha um canto para conhecer.</p></div><div class="featured-layout"><a class="spotlight-card" href="#/conteudo/${encodeURIComponent(spotlight.id)}">${media({ ...spotlight, image: spotlightPhoto })}<div class="spotlight-copy"><span class="eyebrow">${escape(categoryLabel(spotlight.category))}</span><h3>${escape(spotlight.title)}</h3><p>${escape(spotlight.summary)}</p><span class="spotlight-action">Conheça este canto</span></div></a><div class="featured-list">${sidePlaces.map((item) => `<a class="featured-item" href="#/conteudo/${encodeURIComponent(item.id)}">${media(item)}<div class="featured-item-copy"><span class="eyebrow">${escape(categoryLabel(item.category))}</span><h3>${escape(item.title)}</h3><p>${escape(item.summary)}</p></div></a>`).join('')}</div></div></div></section>`;
}

function home(): string {
  const station = getContent('estacao-ferroviaria');
  const heroPhoto = station?.image ? media({ ...station, image: { ...station.image, fit: 'cover' } }, true) : '';
  return `<section class="tourism-hero" aria-labelledby="home-title"><figure class="tourism-hero-photo">${heroPhoto}</figure><svg class="hero-top-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="#54b9e5" d="M0 0H1440V75C1040 50 1060 11 650 48S170 70 0 40Z"/><path fill="#a7dff3" d="M0 0H1440V58C1040 38 1040 0 650 33S170 52 0 28Z"/><path fill="#fff" d="M0 0H1440V40C1090 30 1060-14 650 20S180 36 0 14Z"/></svg><div class="container tourism-hero-content"><span class="eyebrow">Salgado, Sergipe</span><h1 id="home-title">Uma cidade.<br>Muitas <em>histórias.</em></h1><p>Um convite para descobrir os lugares, os saberes e as memórias que dão sentido a cada canto de Salgado.</p><div class="hero-actions"><a class="button button-primary" href="#/explorar">Explore os cantos</a><a class="text-link" href="#/quem-somos">Conheça o projeto</a></div></div><svg class="hero-bottom-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path fill="#4bc7e4" d="M0 29C480 100 960-20 1440 25V70H0Z"/><path fill="#19b8dc" d="M0 45C480 100 960 0 1440 40V70H0Z"/></svg></section>
    ${featuredSection()}
    <div class="home-catalog-band">${catalog()}</div>
    <section class="memory-section"><div class="container memory-inner"><div class="memory-symbol" aria-hidden="true">${icon('memoria-local')}</div><div><span class="eyebrow">Memória que se constrói junto</span><h2>Os lugares contam.<br>As pessoas dão voz.</h2><p>Entre lugares, paisagens e tradições, a memória de Salgado ganha forma. Conheça os registros que conectam a história da cidade ao cotidiano de sua gente.</p><a class="button button-light" href="#/memoria-local">Explore a Memória Local</a></div><div class="memory-aside"><span>Da pesquisa<br>ao registro autoral.</span><p>Observar. Escutar.<br>Registrar. Preservar.</p></div></div></section>
    <div class="home-map-band"><div class="city-flag-strip container"><a class="city-flag-link" href="${escape(cityMapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Ver Salgado, Sergipe, no Google Maps (abre em nova aba)"><img src="${import.meta.env.BASE_URL}bandeira-salgado.png" width="1448" height="1086" alt="Bandeira do município de Salgado, Sergipe" loading="lazy" /><span><strong>Salgado, Sergipe</strong><span>Veja a cidade no Google Maps</span><span class="city-flag-hint">Abre em nova aba</span></span>${icon('pin')}</a></div>${mapSection()}</div>`;
}

function pageHeader(eyebrow: string, title: string, description: string): string {
  return `<div class="page-heading container"><a class="breadcrumb" href="#/inicio">Início</a><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div>`;
}

function about(): string {
  return `${pageHeader('Quem Somos', 'Um olhar próximo.<br>Um projeto coletivo.', 'Cidade - Salgado em Cada Canto é um projeto acadêmico de Gerência de Projetos, dedicado à valorização da história, do turismo e da memória local de Salgado, Sergipe.')}
    <section class="container prose-layout"><div class="prose"><h2>Por que Salgado?</h2><p>Conhecer os lugares da nossa cidade é uma forma de valorizar suas raízes e fortalecer o sentimento de pertencimento. O projeto reúne História, Turismo e Memória Local em um espaço dedicado a Salgado e à sua identidade.</p><h2>Nosso acervo</h2><p>Textos, fotografias e imagens históricas apresentam diferentes olhares sobre a cidade. Dos espaços de convivência às paisagens ligadas às águas, cada registro aproxima o visitante da história e do cotidiano salgadense.</p><h2>A equipe</h2><p>O projeto é desenvolvido por Jader Santana, Antonio Fontes e Eric Nascimento, sob orientação da professora ${escape(projectDetails.teacher)}.</p><div class="team-grid">${projectDetails.roles.map(([role, name]) => `<div class="team-card"><h3>${escape(role)}</h3><p>${escape(name)}</p></div>`).join('')}</div><h2>Vínculo acadêmico</h2><dl class="academic-details"><dt>Instituição</dt><dd>${escape(projectDetails.institution)}</dd><dt>Professora</dt><dd>${escape(projectDetails.teacher)}</dd><dt>Alunos</dt><dd>${escape(projectDetails.students.join(', '))}</dd></dl></div><aside class="project-aside"><span class="eyebrow">O projeto</span><h3>Conhecer para valorizar.</h3><dl><dt>Disciplina</dt><dd>Gerência de Projetos · 2026.2</dd><dt>Abrangência</dt><dd>Salgado, Sergipe</dd><dt>Áreas do acervo</dt><dd>História, Turismo e Memória Local</dd></dl><a class="text-link" href="#/explorar">Explore o catálogo</a></aside></section>`;
}

function contact(): string {
  return `${pageHeader('Fale conosco', 'Uma boa conversa<br>começa por aqui.', 'Tem uma sugestão, uma dúvida ou uma história de Salgado para compartilhar? Entre em contato com Antonio Fontes, responsável pela gerência e pelo desenvolvimento do projeto.')}
    <section class="container contact-section" aria-label="Canais de contato do projeto"><div class="contact-layout"><a class="contact-card" href="mailto:${escape(projectContact.email)}"><span class="contact-icon">${icon('mail')}</span><span class="contact-kind">E-mail</span><strong class="contact-value">${escape(projectContact.email)}</strong><span class="contact-help">Escreva para ${escape(projectContact.name)}</span></a><a class="contact-card" href="${escape(projectContact.phoneLink)}"><span class="contact-icon">${icon('phone')}</span><span class="contact-kind">Telefone</span><strong class="contact-value">${escape(projectContact.phone)}</strong><span class="contact-help">Toque para ligar e conversar</span></a></div><p class="contact-note">Os links abrem o aplicativo de e-mail ou de chamadas disponível no seu dispositivo.</p></section>`;
}

function privacy(): string {
  return `${pageHeader('Privacidade / LGPD', 'Respeito em cada registro.', 'Informações sobre a navegação no site, o conteúdo do acervo e os serviços externos acessados por links.')}
    <section class="container prose-layout"><div class="prose"><h2>Navegação e dados</h2><p>O site não oferece cadastro, login, formulário de envio ou comentários. As buscas e os filtros são processados no próprio navegador e não são enviados a um servidor do projeto.</p><p>O código do site não utiliza cookies, armazenamento local, ferramentas de análise de visitas ou publicidade, nem solicita sua localização.</p><h2>Imagens e conteúdo</h2><p>O acervo reúne fotografias e imagens históricas de Salgado. Os créditos disponíveis acompanham as imagens e os registros. A apresentação dos conteúdos considera a autoria e a privacidade das pessoas, sem divulgar endereços particulares de moradores. Os canais de contato do projeto estão disponíveis na página <a class="text-link" href="#/fale-conosco">Fale conosco</a>. Obs: Na única foto não registrada por nós, não há qualquer problema de direito autoral com a fotografia, pois pela Lei de Direitos Autorais <a class="text-link" href="https://www.planalto.gov.br/ccivil_03/leis/l9610.htm" target="_blank" rel="noopener noreferrer" aria-label="Consultar a Lei nº 9.610/1998 no site do Planalto (abre em nova aba)">Lei nº 9.610/1998</a> a foto se encontra em domínio público, uma vez que a mesma completa 70 anos de divulgação. </p><h2>Hospedagem e serviços externos</h2><p>As imagens e as fontes usadas pelo site são carregadas localmente. Não há mapa incorporado ou carregamento automático de serviços do Google.</p><p>Os links para o Google Maps abrem o serviço externo quando selecionados, em uma nova aba. A navegação nesse serviço segue a política de privacidade do Google.</p><p>O serviço de hospedagem pode registrar informações técnicas de acesso conforme suas configurações e sua própria política de privacidade.</p><h2>Contato com a equipe</h2><p>A página Fale conosco oferece links de e-mail e telefone. Ao selecionar um deles, você abre o aplicativo correspondente do seu dispositivo. O site não recebe nem armazena a mensagem ou a chamada; o envio e o uso dos dados seguem as condições do serviço escolhido.</p><h2>Responsáveis pelo projeto</h2><p>Instituição: ${escape(projectDetails.institution)}.</p><p>Alunos: ${escape(projectDetails.students.join(', '))}.</p><p>Professora orientadora: ${escape(projectDetails.teacher)}.</p><a class="text-link" href="#/quem-somos">Conheça a equipe e suas responsabilidades</a></div><aside class="project-aside"><span class="eyebrow">Sua navegação</span><h3>Simples e direta.</h3><ul class="plain-list"><li>Sem cadastro de visitantes</li><li>Sem formulário de coleta</li><li>Sem análise de visitas</li><li>Google Maps por link externo</li></ul></aside></section>`;
}

function gallery(item: Content): string {
  const narrativePhotos = storyPhotos(item);
  const photos = (item.gallery ?? []).filter((photo) => {
    if (narrativePhotos.includes(photo)) return false;
    const path = photo.src;
    return path.startsWith('fotos/') && !path.includes('..') && !/[\\?#]/.test(path);
  });

  if (photos.length === 0) return '';

  return `<section class="photo-gallery" aria-labelledby="gallery-title">
    <h2 id="gallery-title">Mais fotos deste canto</h2>
    <div class="detail-gallery">
      ${photos.map((photo) => `
        <figure class="gallery-item">
          ${media({ ...item, image: photo })}
          <figcaption>${escape(photo.alt)}</figcaption>
        </figure>
      `).join('')}
    </div>
  </section>`;
}

function credits(item: Content): string {
  const textCredit = hasPublishedText(item.author) ? `<p>Texto: ${escape(item.author)}.</p>` : '';
  const photos = [item.image, ...(item.gallery ?? [])].filter((photo): photo is NonNullable<Content['image']> => photo !== null && photo.src.startsWith('fotos/') && !photo.src.includes('..') && !/[\\?#]/.test(photo.src));
  const photoAuthors = [...new Set(photos.map((photo) => photo.author.trim()).filter(hasPublishedText))];
  const photoCredit = photoAuthors.length ? `<p>${photos.length > 1 ? 'Fotografias' : 'Fotografia'}: ${photoAuthors.map(escape).join('; ')}.</p>` : '';
  const sources = item.sources.filter(hasPublishedText);
  if (!textCredit && !photoCredit && sources.length === 0) return '';
  return `<section class="content-credits" aria-label="Créditos e fontes"><h2>Créditos e fontes</h2>${textCredit}${photoCredit}${sources.length ? `<ul>${sources.map((source) => `<li>${escape(source)}</li>`).join('')}</ul>` : ''}</section>`;
}

function placeMapsUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname !== 'maps.app.goo.gl' || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}

function detail(item: Content): string {
  const isCityHistory = item.id === 'historia-de-salgado';
  const isStory = storyPhotos(item).length > 0;
  const locationLabel = item.location.public && hasPublishedText(item.location.label) ? item.location.label : null;
  const visitInfo = hasPublishedText(item.visitInfo) ? item.visitInfo : null;
  const points = getMapPoints([item]);
  const mapsUrl = item.location.public ? placeMapsUrl(item.location.mapsUrl) : null;
  const mapsLabel = hasPublishedText(item.location.mapsLabel) ? item.location.mapsLabel : `Ver ${item.title} no mapa`;
  const mapsLink = mapsUrl
    ? `<a class="text-link" href="${escape(mapsUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(mapsLabel)} (abre em nova aba)">${escape(mapsLabel)}</a>`
    : '<a class="text-link" href="#/mapa">Ver Salgado no mapa</a>';
  const showLocation = !isCityHistory && Boolean(locationLabel || visitInfo || points.length || mapsUrl);
  const locationCard = showLocation ? `<aside class="project-aside"><span class="eyebrow">Onde encontrar</span><h3>${escape(locationLabel || item.title)}</h3>${visitInfo ? `<p>${escape(visitInfo)}</p>` : ''}${points.map((point) => `<p>Coordenadas: ${point.lat}, ${point.lng}.</p>`).join('')}${mapsLink}</aside>` : '';
  return `<article class="container detail-page${isStory ? ' story-page' : ''}"><nav class="breadcrumbs" aria-label="Caminho"><a href="#/inicio">Início</a><span>/</span><a href="#/${item.category}">${escape(categoryLabel(item.category))}</a></nav><div class="detail-heading"><span class="eyebrow">${escape(categoryLabel(item.category))} · Salgado, SE</span><h1>${escape(item.title)}</h1><p>${escape(item.summary)}</p>${isStory && hasPublishedText(item.author) ? `<p class="story-byline">Relato pessoal de <strong>${escape(item.author)}</strong></p>` : ''}</div>${isStory ? '' : media(item, true)}${gallery(item)}<div class="prose-layout detail-body${showLocation ? '' : ' detail-body-wide'}"><div class="prose">${isCityHistory || isStory ? '' : '<h2>Conheça este canto</h2>'}${storyBody(item)}${credits(item)}</div>${locationCard}</div><a class="button button-primary" href="#/${item.category}">Voltar para ${escape(categoryLabel(item.category))}</a></article>`;
}

function renderResults(): void {
  const list = document.querySelector<HTMLElement>('#catalog-results');
  if (!list) return;
  const results = filterContents(contents, currentCategory, currentQuery);
  const count = results.length;
  document.querySelector('#results-count')!.textContent = `${count} ${count === 1 ? 'registro encontrado' : 'registros encontrados'}${currentCategory === 'todas' ? '' : ` em ${categoryLabel(currentCategory)}`}`;
  list.innerHTML = count ? results.map(card).join('') : '<div class="empty-results"><h3>Nenhum canto encontrado.</h3><p>Tente outra palavra ou explore todas as categorias.</p><button class="button button-primary" type="button" id="reset-filters">Limpar filtros e busca</button></div>';
  document.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.category === currentCategory)));
  document.querySelector<HTMLButtonElement>('.search-reset')!.hidden = !currentQuery;
  document.querySelector('#reset-filters')?.addEventListener('click', () => {
    currentCategory = 'todas';
    currentQuery = '';
    const search = document.querySelector<HTMLInputElement>('#catalog-search')!;
    search.value = '';
    renderResults();
    search.focus();
  });
  bindPhotos();
}

function bindPhotos(): void {
  document.querySelectorAll<HTMLImageElement>('img[data-photo]').forEach((image) => {
    const fallback = (): void => {
      const item = getContent(image.dataset.photo!);
      if (item && image.parentElement) image.parentElement.innerHTML = categoryArtwork(item);
    };
    image.addEventListener('error', fallback, { once: true });
    if (image.complete && image.naturalWidth === 0) fallback();
  });
}

function closeMenu(): void {
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('is-open');
}

function render(initial = false): void {
  closeMenu();
  let route: string;
  try { route = decodeURIComponent(location.hash.replace(/^#\/?/, '') || 'inicio'); } catch { route = 'invalida'; }
  const category = categories.find((item) => item.id === route);
  let title = 'Início';
  if (route === 'inicio') main.innerHTML = home();
  else if (route === 'explorar' || category) {
    title = category?.label ?? 'Explore os cantos';
    main.innerHTML = `${pageHeader(category ? 'Explore por categoria' : 'O catálogo', category?.label ?? 'Salgado, canto a canto.', category?.description ?? 'Conheça os lugares, as paisagens e as histórias que compõem o acervo de Salgado.')}${catalog(category?.id ?? 'todas')}`;
  } else if (route === 'quem-somos') { title = 'Quem Somos'; main.innerHTML = about(); }
  else if (route === 'fale-conosco') { title = 'Fale conosco'; main.innerHTML = contact(); }
  else if (route === 'privacidade') { title = 'Privacidade e LGPD'; main.innerHTML = privacy(); }
  else if (route === 'mapa') { title = 'Onde encontrar'; main.innerHTML = `${pageHeader('Onde encontrar', 'Salgado no mapa.', 'Veja a localização de Salgado, Sergipe, e abra a cidade no Google Maps.')}${mapSection(true)}`; }
  else if (route.startsWith('conteudo/')) {
    const item = getContent(route.slice(9));
    if (item) { title = item.title; main.innerHTML = detail(item); }
    else { title = 'Conteúdo não encontrado'; main.innerHTML = notFound(); }
  } else { title = 'Página não encontrada'; main.innerHTML = notFound(); }
  document.title = `${title} · Cidade - Salgado em Cada Canto`;
  nav.querySelectorAll('a').forEach((link) => {
    const active = link.getAttribute('href') === `#/${route}`;
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  document.querySelector<HTMLFormElement>('.search-form')?.addEventListener('submit', (event) => event.preventDefault());
  document.querySelector<HTMLInputElement>('#catalog-search')?.addEventListener('input', (event) => {
    currentQuery = (event.target as HTMLInputElement).value;
    renderResults();
  });
  document.querySelector('.search-reset')?.addEventListener('click', () => {
    currentQuery = '';
    const search = document.querySelector<HTMLInputElement>('#catalog-search')!;
    search.value = '';
    renderResults();
    search.focus();
  });
  document.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((button) => button.addEventListener('click', () => {
    currentCategory = button.dataset.category as Filter;
    renderResults();
  }));
  renderResults();
  bindPhotos();
  if (!initial) { window.scrollTo({ top: 0, behavior: 'instant' }); main.focus({ preventScroll: true }); }
}

function notFound(): string {
  return `<section class="container not-found"><span class="eyebrow">Este canto ainda não existe</span><h1>Vamos encontrar<br>outro caminho?</h1><p>A página ou o registro solicitado não foi encontrado.</p><a class="button button-primary" href="#/explorar">Voltar ao catálogo</a></section>`;
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
nav.addEventListener('click', (event) => { if ((event.target as HTMLElement).closest('a')) closeMenu(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') { closeMenu(); menuToggle.focus(); }
});
document.addEventListener('click', (event) => {
  if (!(event.target as HTMLElement).closest('.site-header')) closeMenu();
});
document.querySelector('.skip-link')!.addEventListener('click', (event) => { event.preventDefault(); main.focus(); main.scrollIntoView(); });
window.addEventListener('hashchange', () => render());
render(true);
