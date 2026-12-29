const { projects, experience, skills, highlights } = profileData;
const highlightList = document.getElementById('highlight-list');
const projectGrid = document.getElementById('project-grid');
const experienceGrid = document.getElementById('experience-grid');
const skillsGrid = document.getElementById('skills-grid');
const storyDialog = document.getElementById('story-dialog');
const postDialog = document.getElementById('post-dialog');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function art(kind, image = null, alt = '') {
  const photo = image ? `<img src="${image}" alt="${alt}" loading="lazy">` : '';
  if (kind === 'water') return `<span class="project-art art-water"><span class="water-device"></span><span class="art-caption">DOOMSCROLL DETECTED</span>${photo}</span>`;
  if (kind === 'sign') return `<span class="project-art art-sign"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M31 47V24c0-4 7-5 8 0v20h3V13c0-5 8-5 8 0v31h3V19c0-5 8-5 8 0v25h3V29c0-5 8-5 8 0v33c0 17-12 27-29 27-13 0-21-6-26-18l-8-17c-2-5 4-9 8-5l14 14z" fill="#f3c49d" stroke="#465184" stroke-width="4" stroke-linejoin="round"/></svg><span class="art-caption">SIGNS INTO WORDS</span>${photo}</span>`;
  return `<span class="project-art art-next"><span>＋</span><small>Room for the next build</small></span>`;
}

if (profileData.profilePhoto) {
  const photo = document.getElementById('profile-image');
  photo.src = profileData.profilePhoto;
  photo.hidden = false;
  photo.onerror = () => { photo.hidden = true; };
  document.querySelector('.profile-photo').setAttribute('aria-label', 'Photo of Raymond Li');
}
document.getElementById('project-count').textContent = projects.length;
document.getElementById('project-count-label').textContent = projects.length === 1 ? 'project' : 'projects';
document.getElementById('experience-count').textContent = experience.length;
document.getElementById('skills-count').textContent = skills.length;
document.getElementById('project-list-count').textContent = `Showing ${projects.length} ${projects.length === 1 ? 'project' : 'projects'}`;

highlightList.innerHTML = highlights.map(item => `<button type="button" class="highlight" data-highlight="${item.id}" aria-label="Play ${item.label} highlight"><span class="highlight-ring"><span class="highlight-inner">${item.coverImage ? `<img class="highlight-cover-image" src="${item.coverImage}" alt="">` : ''}<span class="highlight-symbol">${item.symbol}</span></span></span><span class="highlight-label">${item.label}</span></button>`).join('');
projectGrid.innerHTML = projects.map(project => `<button type="button" class="project-card" data-project="${project.id}" aria-label="Open ${project.title} post">${art(project.art, project.slides[0]?.image, project.slides[0]?.alt || '')}${project.slides.length > 1 ? `<span class="multi-slide-badge" aria-hidden="true">▧ ${project.slides.length}</span>` : ''}<span class="project-info"><strong>${project.title}</strong><small>${project.year}</small></span><small>${project.type}</small></button>`).join('');
document.querySelectorAll('.project-card img, .highlight-cover-image').forEach(photo => photo.addEventListener('error', () => photo.remove(), {once: true}));
experienceGrid.innerHTML = experience.map(job => `<button type="button" class="experience-card" data-experience="${job.art}" aria-label="Play ${job.company} highlight"><span class="experience-art ${job.art}"><b>${job.company}</b></span><span class="experience-copy"><small>${job.period}</small><h3>${job.company}</h3><p>${job.role} · ${job.team}</p><p>${job.summary}</p></span></button>`).join('');
skillsGrid.innerHTML = skills.map(group => `<section class="skill-group"><h3>${group.name}</h3><div class="skill-tags">${group.items.map(item => `<span>${item}</span>`).join('')}</div></section>`).join('');

function selectTab(id, scroll = false) {
  document.querySelectorAll('[role="tab"]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.tab === id)));
  document.querySelectorAll('.tab-panel').forEach(panel => panel.hidden = panel.id !== `tab-${id}`);
  if (scroll) document.querySelector('.portfolio').scrollIntoView({behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start'});
}
document.querySelectorAll('[role="tab"]').forEach(button => button.addEventListener('click', () => selectTab(button.dataset.tab)));

let activeHighlight = null;
let storyIndex = 0;
let storyTimer = null;

function stopStoryTimer() { if (storyTimer) clearTimeout(storyTimer); storyTimer = null; }
function startStoryTimer() { stopStoryTimer(); if (!reducedMotion.matches) storyTimer = setTimeout(nextStory, 6000); }

function renderStory() {
  const slide = activeHighlight.slides[storyIndex];
  document.getElementById('story-highlight-name').textContent = activeHighlight.label;
  document.getElementById('story-progress').innerHTML = activeHighlight.slides.map((_, index) => `<span class="${index < storyIndex ? 'done' : index === storyIndex ? 'active' : ''}"><i></i></span>`).join('');
  document.getElementById('story-body').className = `story-body theme-${slide.theme}`;
  document.getElementById('story-body').innerHTML = `${slide.image ? `<img class="story-photo" src="${slide.image}" alt="">` : ''}<div class="story-content"><span class="story-symbol">${activeHighlight.symbol}</span><span class="story-eyebrow">${slide.eyebrow}</span><h2>${slide.title}</h2><p>${slide.body}</p></div>`;
  document.querySelector('.story-photo')?.addEventListener('error', event => event.target.remove(), {once: true});
  document.getElementById('story-count').textContent = `${storyIndex + 1} / ${activeHighlight.slides.length}`;
  startStoryTimer();
}

function openHighlight(id) {
  activeHighlight = highlights.find(item => item.id === id);
  if (!activeHighlight) return;
  storyIndex = 0;
  if (!storyDialog.open) storyDialog.showModal();
  document.body.classList.add('dialog-open');
  renderStory();
}
function nextStory() { if (!activeHighlight) return; if (storyIndex + 1 < activeHighlight.slides.length) { storyIndex++; renderStory(); } else storyDialog.close(); }
function previousStory() { if (!activeHighlight) return; if (storyIndex > 0) { storyIndex--; renderStory(); } else { renderStory(); } }

highlightList.addEventListener('click', event => { const item = event.target.closest('[data-highlight]'); if (item) openHighlight(item.dataset.highlight); });
experienceGrid.addEventListener('click', event => { const item = event.target.closest('[data-experience]'); if (item) openHighlight(item.dataset.experience); });
document.getElementById('story-next').addEventListener('click', nextStory);
document.getElementById('story-prev').addEventListener('click', previousStory);
document.getElementById('story-close').addEventListener('click', () => storyDialog.close());
document.getElementById('story-more').addEventListener('click', () => { const target = activeHighlight?.target; storyDialog.close(); if (target) selectTab(target, true); });
storyDialog.addEventListener('close', () => { stopStoryTimer(); activeHighlight = null; if (!postDialog.open) document.body.classList.remove('dialog-open'); });
document.addEventListener('keydown', event => { if (!storyDialog.open) return; if (event.key === 'ArrowRight') nextStory(); if (event.key === 'ArrowLeft') previousStory(); });

let activeProject = null;
let postIndex = 0;
const postMedia = document.getElementById('post-media');
const slideGlyphs = { 'water-detect': '◎', 'water-model': '{ }', 'water-build': '↗', 'water-result': '85%', 'sign-data': '500+', 'sign-model': 'A–Z', 'sign-search': '⌕', 'sign-result': '92%' };

function renderPostSlide() {
  if (!activeProject) return;
  const slide = activeProject.slides[postIndex];
  const fallback = postIndex === 0 ? art(activeProject.art) : `<span class="slide-glyph ${String(slideGlyphs[slide.style]).length > 3 ? 'glyph-small' : ''}" aria-hidden="true">${slideGlyphs[slide.style] || '✦'}</span>`;
  const stage = document.getElementById('carousel-stage');
  const videoId = /^[A-Za-z0-9_-]{11}$/.test(slide.videoId || '') ? slide.videoId : null;
  stage.innerHTML = videoId
    ? `<div class="carousel-slide video-slide"><div class="video-poster">${art(activeProject.art)}<button class="video-play" type="button" aria-label="Play project demo video"><span aria-hidden="true">▶</span> Play demo</button></div></div>`
    : `<div class="carousel-slide ${slide.style} ${postIndex === 0 ? 'slide-cover' : ''}" role="img" aria-label="${slide.alt}">${fallback}${slide.image ? `<img class="slide-photo" src="${slide.image}" alt="${slide.alt}">` : ''}<div class="slide-copy"><span class="slide-label">${slide.label}</span><h3>${slide.title}</h3><p>${slide.detail}</p></div></div>`;
  stage.querySelector('.video-play')?.addEventListener('click', () => {
    stage.querySelector('.video-slide').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0" title="${slide.alt}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  });
  stage.querySelector('.slide-photo')?.addEventListener('error', event => event.target.remove(), {once: true});
  document.querySelector('.carousel-footer').hidden = activeProject.slides.length < 2;
  document.getElementById('post-count').textContent = `${postIndex + 1} / ${activeProject.slides.length}`;
  document.getElementById('post-prev').disabled = postIndex === 0;
  document.getElementById('post-next').disabled = postIndex === activeProject.slides.length - 1;
  document.getElementById('post-dots').innerHTML = activeProject.slides.map((_, index) => `<button type="button" data-slide="${index}" aria-label="Go to slide ${index + 1}" aria-current="${index === postIndex}"></button>`).join('');
}

function goToPostSlide(index) {
  if (!activeProject || index < 0 || index >= activeProject.slides.length) return;
  postIndex = index;
  renderPostSlide();
}

function openProject(id) {
  activeProject = projects.find(item => item.id === id);
  if (!activeProject) return;
  postIndex = 0;
  document.getElementById('post-kicker').textContent = `${activeProject.type} / ${activeProject.year}`;
  document.getElementById('post-title').textContent = activeProject.title;
  document.getElementById('post-caption').textContent = activeProject.caption || activeProject.summary;
  document.getElementById('post-story').textContent = activeProject.story;
  document.getElementById('post-result').textContent = activeProject.result;
  document.getElementById('post-tech').innerHTML = activeProject.tech.map(item => `<span>${item}</span>`).join('');
  document.getElementById('post-links').innerHTML = (activeProject.links || []).map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a>`).join('');
  document.getElementById('post-foot').textContent = activeProject.slides.length > 1 ? 'Swipe, use the arrows, or tap a dot to browse the slides.' : 'Watch the demo, then explore the project links.';
  renderPostSlide();
  if (!postDialog.open) postDialog.showModal();
  document.body.classList.add('dialog-open');
}
projectGrid.addEventListener('click', event => { const card = event.target.closest('[data-project]'); if (card) openProject(card.dataset.project); });
document.getElementById('post-close').addEventListener('click', () => postDialog.close());
document.getElementById('post-prev').addEventListener('click', () => goToPostSlide(postIndex - 1));
document.getElementById('post-next').addEventListener('click', () => goToPostSlide(postIndex + 1));
document.getElementById('post-dots').addEventListener('click', event => { const dot = event.target.closest('[data-slide]'); if (dot) goToPostSlide(Number(dot.dataset.slide)); });
document.addEventListener('keydown', event => { if (!postDialog.open) return; if (event.key === 'ArrowRight') goToPostSlide(postIndex + 1); if (event.key === 'ArrowLeft') goToPostSlide(postIndex - 1); });
postDialog.addEventListener('close', () => { activeProject = null; if (!storyDialog.open) document.body.classList.remove('dialog-open'); });
let swipeStart = null;
postMedia.addEventListener('pointerdown', event => { swipeStart = { x: event.clientX, y: event.clientY }; });
postMedia.addEventListener('pointerup', event => { if (!swipeStart) return; const dx = event.clientX - swipeStart.x; const dy = event.clientY - swipeStart.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) goToPostSlide(postIndex + (dx < 0 ? 1 : -1)); swipeStart = null; });
postMedia.addEventListener('pointercancel', () => { swipeStart = null; });

const params = new URLSearchParams(window.location.search);
if (params.has('tab') && ['projects', 'experience', 'skills', 'about'].includes(params.get('tab'))) selectTab(params.get('tab'));
if (params.has('highlight')) openHighlight(params.get('highlight'));
if (params.has('project')) openProject(params.get('project'));
