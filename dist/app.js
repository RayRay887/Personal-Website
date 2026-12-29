const { projects, experience, skills } = profileData;
const highlightList = document.getElementById('highlight-list');
const projectGrid = document.getElementById('project-grid');
const experienceGrid = document.getElementById('experience-grid');
const skillsGrid = document.getElementById('skills-grid');
const jobDialog = document.getElementById('job-dialog');
const postDialog = document.getElementById('post-dialog');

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
  document.querySelectorAll('.post-avatar').forEach(avatar => {
    const thumbnail = photo.cloneNode();
    thumbnail.removeAttribute('id');
    thumbnail.className = 'post-profile-image';
    thumbnail.alt = '';
    avatar.replaceChildren(thumbnail);
  });
}
document.getElementById('project-count').textContent = projects.length;
document.getElementById('project-count-label').textContent = projects.length === 1 ? 'project' : 'projects';
document.getElementById('experience-count').textContent = experience.length;
document.getElementById('skills-count').textContent = skills.reduce((total, group) => total + group.items.length, 0);

highlightList.innerHTML = experience.map(job => `<button type="button" class="highlight" data-highlight="${job.art}" aria-haspopup="dialog" aria-label="${job.company} ${job.stories?.length ? 'stories' : 'experience'}">
  <span class="highlight-ring"><span class="highlight-inner">
    <img class="highlight-logo" src="${job.logo}" alt="">
  </span></span>
  <span class="highlight-label">${job.company}</span>
</button>`).join('');
projectGrid.innerHTML = projects.map(project => `<button type="button" class="project-card" data-project="${project.id}" aria-label="Open ${project.title} post">${art(project.art, project.slides[0]?.image, project.slides[0]?.alt || '')}${project.slides.length > 1 ? `<span class="multi-slide-badge" aria-hidden="true">▧ ${project.slides.length}</span>` : ''}<span class="project-info"><strong>${project.title}</strong><small>${project.year}</small></span><small>${project.type}</small></button>`).join('');
document.querySelectorAll('.project-card img, .highlight-cover-image').forEach(photo => photo.addEventListener('error', () => photo.remove(), {once: true}));
experienceGrid.innerHTML = experience.map(job => `<button type="button" class="experience-card ${job.art}" data-experience="${job.art}" aria-haspopup="dialog" aria-label="View ${job.company} experience">
  <img class="company-logo" src="${job.logo}" alt="${job.company}">
</button>`).join('');
skillsGrid.innerHTML = skills.map(group => `<section class="skill-group"><h3>${group.name}</h3><div class="skill-tags">${group.items.map(item => `<span>${item}</span>`).join('')}</div></section>`).join('');

function selectTab(id) {
  document.querySelectorAll('[role="tab"]').forEach(button => button.setAttribute('aria-selected', String(button.dataset.tab === id)));
  document.querySelectorAll('.tab-panel').forEach(panel => panel.hidden = panel.id !== `tab-${id}`);
}
document.querySelectorAll('[role="tab"]').forEach(button => button.addEventListener('click', () => selectTab(button.dataset.tab)));

function openExperience(id) {
  const job = experience.find(item => item.art === id);
  if (!job) return;
  document.getElementById('job-title').textContent = job.company;
  document.getElementById('job-role').textContent = `${job.role} \u00b7 ${job.team}`;
  document.getElementById('job-period').textContent = `${job.period} \u00b7 ${job.location}`;
  const list = document.getElementById('job-bullets');
  list.replaceChildren(...job.bullets.map(text => {
    const bullet = document.createElement('li');
    bullet.textContent = text;
    return bullet;
  }));
  jobDialog.showModal();
  list.scrollTop = 0;
  document.body.classList.add('dialog-open');
}

for (const container of [highlightList, experienceGrid]) {
  container.addEventListener('click', event => {
    const button = event.target.closest('[data-highlight], [data-experience]');
    if (button) openCompany(button.dataset.highlight || button.dataset.experience, Boolean(button.dataset.highlight));
  });
}
document.getElementById('job-close').addEventListener('click', () => jobDialog.close());
jobDialog.addEventListener('click', event => {
  if (event.target === jobDialog) jobDialog.close();
});
jobDialog.addEventListener('close', () => {
  if (!postDialog.open) document.body.classList.remove('dialog-open');
});

const reel = document.getElementById('reel');
const media = document.getElementById('reel-media');
const pause = document.getElementById('reel-pause');
const progress = document.getElementById('reel-progress');
const previous = document.getElementById('reel-prev');
const next = document.getElementById('reel-next');
let currentJob;
let currentSlide;
let paused;
let frame;

function openCompany(id, fromHighlight) {
  const job = experience.find(item => item.art === id);
  if (!job) return;
  if (!fromHighlight || !job.stories?.length) return openExperience(id);
  currentJob = job;
  document.getElementById('reel-name').textContent = job.company;
  progress.replaceChildren(...job.stories.map(() => document.createElement('span')));
  reel.showModal();
  document.body.classList.add('dialog-open');
  showStory(0);
}

function showStory(index) {
  if (index < 0 || !reel.open) return;
  if (index >= currentJob.stories.length) return reel.close();
  cancelAnimationFrame(frame);
  currentSlide = index;
  const slide = currentJob.stories[index];
  const src = 'assets/' + currentJob.art + '/' + slide.file;
  const isVideo = slide.file.endsWith('.mp4');
  const asset = document.createElement(isVideo ? 'video' : 'img');
  if (isVideo) asset.setAttribute('aria-label', slide.alt || 'Microsoft story video');
  if (isVideo) {
    asset.muted = true;
    asset.playsInline = true;
    asset.onended = () => { if (asset.isConnected) showStory(index + 1); };
  } else {
    asset.alt = slide.alt || '';
  }
  asset.src = src;
  media.replaceChildren(asset);
  media.style.backgroundImage = isVideo ? 'none' : 'url("' + src + '")';
  previous.disabled = index === 0;
  next.setAttribute('aria-label', index === currentJob.stories.length - 1 ? 'Finish story' : 'Next story');
  Array.from(progress.children).forEach((bar, i) => {
    bar.style.setProperty('--fill', i < index ? '100%' : '0%');
  });
  let elapsed = 0;
  let last = performance.now();
  function tick(now) {
    if (!paused && (isVideo || asset.naturalWidth)) {
      elapsed += now - last;
      const fraction = isVideo ? asset.currentTime / asset.duration || 0 : elapsed / 5000;
      progress.children[index].style.setProperty('--fill', Math.min(1, fraction) * 100 + '%');
      if (!isVideo && fraction >= 1) return showStory(index + 1);
    }
    last = now;
    frame = requestAnimationFrame(tick);
  }
  setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  frame = requestAnimationFrame(tick);
}

function setPaused(value) {
  paused = value;
  pause.textContent = paused ? '▶' : 'II';
  pause.setAttribute('aria-label', paused ? 'Play story' : 'Pause story');
  const video = media.querySelector('video');
  if (!video) return;
  if (paused) video.pause();
  else video.play().catch(() => {
    if (video.isConnected && video.paused) setPaused(true);
  });
}

previous.onclick = () => showStory(currentSlide - 1);
next.onclick = () => showStory(currentSlide + 1);
pause.onclick = () => setPaused(!paused);
document.getElementById('reel-close').onclick = () => reel.close();
reel.addEventListener('click', event => { if (event.target === reel) reel.close(); });
reel.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') next.click();
  if (event.key === 'ArrowLeft') previous.click();
});
reel.addEventListener('close', () => {
  cancelAnimationFrame(frame);
  media.replaceChildren();
  media.style.backgroundImage = '';
  document.body.classList.remove('dialog-open');
});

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
    ? `<div class="carousel-slide video-slide"><div class="video-poster">${art(activeProject.art, slide.image, slide.alt)}<button class="video-play" type="button" aria-label="Play project demo video"><span aria-hidden="true">▶</span> Play demo</button></div></div>`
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
  renderPostSlide();
  if (!postDialog.open) postDialog.showModal();
  document.querySelector('.post-scroll').scrollTop = 0;
  document.body.classList.add('dialog-open');
}
projectGrid.addEventListener('click', event => { const card = event.target.closest('[data-project]'); if (card) openProject(card.dataset.project); });
document.getElementById('post-close').addEventListener('click', () => postDialog.close());
document.getElementById('post-prev').addEventListener('click', () => goToPostSlide(postIndex - 1));
document.getElementById('post-next').addEventListener('click', () => goToPostSlide(postIndex + 1));
document.getElementById('post-dots').addEventListener('click', event => { const dot = event.target.closest('[data-slide]'); if (dot) goToPostSlide(Number(dot.dataset.slide)); });
document.addEventListener('keydown', event => { if (!postDialog.open) return; if (event.key === 'ArrowRight') goToPostSlide(postIndex + 1); if (event.key === 'ArrowLeft') goToPostSlide(postIndex - 1); });
postDialog.addEventListener('close', () => {
  document.getElementById('carousel-stage').replaceChildren();
  activeProject = null;
  if (!jobDialog.open && !reel.open) document.body.classList.remove('dialog-open');
});
let swipeStart = null;
postMedia.addEventListener('pointerdown', event => { swipeStart = { x: event.clientX, y: event.clientY }; });
postMedia.addEventListener('pointerup', event => { if (!swipeStart) return; const dx = event.clientX - swipeStart.x; const dy = event.clientY - swipeStart.y; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) goToPostSlide(postIndex + (dx < 0 ? 1 : -1)); swipeStart = null; });
postMedia.addEventListener('pointercancel', () => { swipeStart = null; });

const params = new URLSearchParams(window.location.search);
if (params.has('tab') && ['projects', 'experience', 'skills', 'about'].includes(params.get('tab'))) selectTab(params.get('tab'));
if (!params.has('project') && params.has('highlight')) openCompany(params.get('highlight'), true);
if (params.has('project')) openProject(params.get('project'));
