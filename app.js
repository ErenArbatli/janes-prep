'use strict';

const prep = window.PREP;
const main = document.querySelector('#main');
const status = document.querySelector('#status');
const STORAGE_KEY = 'janes-interview-prep-v1';
const INTERVIEW = prep.interviewDate;
const sections = ['today', 'schedule', 'briefing', 'reading', 'region', 'mock', 'notes', 'vacancy'];
const readingGroups = [
  ['all', 'All readings'], ['regional', 'Regional politics'], ['country', 'Country reports'],
  ['security', 'Security'], ['infrastructure', 'Infrastructure'], ['janes-method', 'Janes'], ['news', 'News watch'],
];
const taskKeys = new Set(prep.days.flatMap(day => day.tasks.map(([id]) => `${day.date}/${id}`)));
const readingKeys = new Set(prep.readings.map(reading => reading.id));
const noteKeys = new Set([
  ...prep.notes.map(([id]) => id), ...prep.countries.map(({ id }) => `country-${id}`),
  ...prep.briefs.map(({ id }) => `brief-${id}`), 'technical', 'mock-first', 'mock-second',
]);
const scoreKeys = new Set(['first', 'second'].flatMap(round => prep.rubric.map(([id]) => `${round}/${id}`)));
const mockIndex = { first: 0, second: 0 };
const comparison = [prep.countries[0].id, prep.countries[4].id];
const clock = { duration: 90, remaining: 90_000, endsAt: 0, interval: null };
let statusTimeout;
let state = emptyState();
let storageError = false;

function emptyState() {
  return { version: 1, tasks: {}, readings: {}, notes: {}, scores: {} };
}

function safeEntries(value, allowedKeys, accepts) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value).filter(([key, item]) => allowedKeys.has(key) && accepts(item)));
}

function validateState(value) {
  if (value?.version !== 1) throw new Error('Unsupported backup format');
  return {
    version: 1,
    tasks: safeEntries(value.tasks, taskKeys, item => item === true),
    readings: safeEntries(value.readings, readingKeys, item => item === true),
    notes: safeEntries(value.notes, noteKeys, item => typeof item === 'string' && item.length <= 6000),
    scores: safeEntries(value.scores, scoreKeys, item => Number.isInteger(item) && item >= 1 && item <= 5),
  };
}

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) state = validateState(JSON.parse(saved));
} catch {
  storageError = true;
}

function announce(message) {
  clearTimeout(statusTimeout);
  status.hidden = false;
  status.textContent = message;
  statusTimeout = setTimeout(() => { status.hidden = true; }, 4000);
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    storageError = true;
    announce('Browser storage is unavailable. Download a backup before closing this tab.');
  }
}

function esc(value = '') {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}

function todayInLondon(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: prep.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date);
  const get = name => parts.find(part => part.type === name).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function dateObject(date) { return new Date(`${date}T12:00:00Z`); }

function displayDate(date, options = { day: 'numeric', month: 'short' }) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: prep.timeZone, ...options }).format(dateObject(date));
}

function dayOffset(from, to) { return Math.round((dateObject(to) - dateObject(from)) / 86_400_000); }

function dayFor(date) {
  return prep.days.find(day => day.date === date) || prep.days.find(day => day.date > date) || prep.days.at(-1);
}

function route() {
  const [id, option] = location.hash.slice(1).split('/');
  return [sections.includes(id) ? id : 'today', option];
}

function webLink(url, label, css = '') {
  return `<a${css ? ` class="${css}"` : ''} href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>`;
}

function sourceLinks(ids) {
  return ids.map(id => prep.readings.find(item => item.id === id)).filter(Boolean)
    .map(({ url, title }) => webLink(url, title, 'source-link')).join('');
}

function intro(title, description, label = '') {
  return `<header class="page-intro">${label ? `<p class="eyebrow">${esc(label)}</p>` : ''}<h1>${esc(title)}</h1><p class="lead">${esc(description)}</p></header>`;
}

function checkbox(variant, id, checked, label) {
  return `<label class="check-control"><input type="checkbox" data-${variant}="${esc(id)}" ${checked ? 'checked' : ''}><span>${esc(label)}</span></label>`;
}

function taskRows(day) {
  return `<ul class="task-list">${day.tasks.map(([id, label, target, link]) => {
    const key = `${day.date}/${id}`;
    return `<li>${checkbox('task', key, state.tasks[key], label)}<a class="task-link" href="#${target}">${esc(link)} <span aria-hidden="true">→</span></a></li>`;
  }).join('')}</ul>`;
}

function numberDone(day) { return day.tasks.filter(([id]) => state.tasks[`${day.date}/${id}`]).length; }

function progress(done, total, label) {
  return `<div class="progress-label"><span>${esc(label)}</span><strong>${done} of ${total}</strong></div><progress value="${done}" max="${total}" aria-label="${esc(label)}">${done} of ${total}</progress>`;
}

function showToday() {
  const date = todayInLondon();
  const day = dayFor(date);
  const difference = dayOffset(date, INTERVIEW);
  const interviewLabel = displayDate(INTERVIEW, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const countLabel = difference > 0 ? `${difference} ${difference === 1 ? 'day' : 'days'} to go` : difference === 0 ? 'Interview today' : 'Interview date passed';
  const sessionLabel = date === day.date ? 'Today’s session' : date < day.date ? 'Next session' : 'Interview day checklist';
  const coreReadings = prep.readings.filter(item => !item.optional);
  return `
    <section class="hero">
      <div><p class="eyebrow">${esc(interviewLabel)}</p><h1>Janes interview prep</h1><p>Prepare for the conversation with the recruiter, build your regional knowledge and rehearse concise answers.</p></div>
      <span class="countdown">${esc(countLabel)}</span>
    </section>
    <div class="dashboard">
      <section class="panel session-panel">
        <div class="section-kicker"><span class="eyebrow">${sessionLabel}</span><span class="pill">${displayDate(day.date)} · ${day.minutes} min</span></div>
        <h2>${esc(day.title)}</h2><p class="muted">${esc(day.goal)}</p>
        ${taskRows(day)}
        <a class="button quiet" href="#schedule/${day.date}">View the schedule <span aria-hidden="true">→</span></a>
      </section>
      <section class="panel progress-panel">
        <h2>Preparation progress</h2>
        <div id="today-progress">${progress(Object.keys(state.tasks).length, taskKeys.size, 'Plan tasks')}
        ${progress(coreReadings.filter(item => state.readings[item.id]).length, coreReadings.length, 'Core readings')}</div>
        <div class="quick-links">
          <a href="#briefing">Read the Janes and interviewer briefing <span aria-hidden="true">→</span></a>
          <a href="#reading">Open the reading list <span aria-hidden="true">→</span></a>
          <a href="#mock">Practise an answer <span aria-hidden="true">→</span></a>
          <a href="#notes">Open interview notes <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </div>
    <section class="panel evening-panel">
      <div><h2>Daily news watch</h2><p>Spend 15 minutes tracing one regional development to an original statement, document or dataset.</p></div>
      <a class="button quiet" href="#reading/news">News sources <span aria-hidden="true">→</span></a>
    </section>`;
}

function showSchedule(option) {
  const date = todayInLondon();
  const day = prep.days.find(item => item.date === option) || dayFor(date);
  return `${intro('Preparation schedule', 'Open a date for its checklist. Complete the first mock on 3 December and repeat it on 6 December.')}
    <div class="schedule-layout">
      <nav class="day-list panel" aria-label="Choose a preparation day">
        ${prep.days.map(item => `<a href="#schedule/${item.date}" ${day.date === item.date ? 'aria-current="date"' : ''}>
          <span class="day-date">${displayDate(item.date)}</span><span>${esc(item.title)}${item.date === date ? '<small>Today</small>' : ''}</span>
          <small class="day-status" data-completion="${item.date}">${numberDone(item)}/${item.tasks.length}</small></a>`).join('')}
      </nav>
      <section class="panel selected-day" aria-label="Selected day">
        <div class="section-kicker"><span class="eyebrow">${esc(day.stage)}</span><span class="pill">${day.minutes} min</span></div>
        <h2>${esc(day.title)}</h2><p class="muted">${esc(day.goal)}</p>${taskRows(day)}
      </section>
    </div>`;
}

function referenceLinks(sources) {
  return `<div class="link-list">${sources.map(([label, url]) => webLink(url, label, 'source-link')).join('')}</div>`;
}

function showBriefing() {
  const { interviewer, company, preparation, sample, example, questions } = window.BRIEFING;
  return `${intro('Janes and your interviewer', 'Use this briefing to prepare a specific reason for joining Janes, two examples from your work and questions for the recruiter.')}
    <section class="panel interviewer-panel" aria-labelledby="interviewer-title">
      <p class="eyebrow">Interviewer</p><h2 id="interviewer-title">${esc(interviewer.name)}</h2>
      <p class="attribution">${esc(interviewer.role)}</p><p>${esc(interviewer.profile)}</p>
      ${referenceLinks(interviewer.sources)}
      <p class="recruiter-call">${esc(prep.recruiterCall)}</p>
    </section>
    <section class="section-space" aria-labelledby="company-title"><h2 id="company-title">What to know about Janes</h2>
      <div class="card-grid briefing-grid">${company.map(item => `<article class="panel"><h3>${esc(item.title)}</h3>
        <p>${esc(item.text)}</p>${referenceLinks(item.sources)}</article>`).join('')}</div>
      <div class="link-list"><a class="source-link" href="#reading/janes-method">Janes methods readings</a>
        <a class="source-link" href="#vacancy">Vacancy summary and original listing</a></div>
    </section>
    <section class="panel section-space" aria-labelledby="preparation-title"><h2 id="preparation-title">What to prepare for the call</h2>
      <dl class="briefing-advice">${preparation.map(item => `<div><dt>${esc(item.title)}</dt><dd>${esc(item.text)}</dd></div>`).join('')}</dl>
    </section>
    <section class="section-space card-grid" aria-label="Practice examples">
      <article class="panel"><h3>A starting point for “Why Janes?”</h3><p class="example-answer">${esc(sample)}</p>
        <p>Use your own words and add a brief example of work you did.</p>
        <a class="button quiet" href="#mock/first">Rehearse in the mock <span aria-hidden="true">→</span></a></article>
      <article class="panel"><h3>A regional example to practise</h3><p>${esc(example.text)}</p>${referenceLinks(example.sources)}</article>
    </section>
    <section class="panel section-space" aria-labelledby="questions-title"><h2 id="questions-title">Questions to ask</h2>
      <ul class="briefing-questions">${questions.map(question => `<li>${esc(question)}</li>`).join('')}</ul>
      <a class="button quiet" href="#notes">Add questions to interview notes <span aria-hidden="true">→</span></a>
    </section>`;
}

function showReading(option) {
  const group = readingGroups.some(([id]) => id === option) ? option : 'all';
  const items = prep.readings.filter(item => group === 'all' || item.group === group);
  const total = prep.readings.filter(item => !item.optional).reduce((sum, item) => sum + item.minutes, 0);
  return `${intro('Central Asia readings', 'Read for country differences and evidence you can use in an answer. After each piece, recall two facts and one thing to monitor.')}
    <nav class="filters" aria-label="Reading categories">${readingGroups.map(([id, label]) => `<a href="#reading/${id}" ${id === group ? 'aria-current="true"' : ''}>${esc(label)}</a>`).join('')}</nav>
    ${group === 'news' ? `<section class="panel"><h2>Daily news watch</h2><p>Pick one relevant report. Check the event and publication dates, seek an original source and distinguish independent reporting from repeated claims.</p><div class="link-list">${prep.news.map(item => webLink(item.url, item.title, 'source-link')).join('')}</div></section>` : `
      <p class="muted reading-summary">${group === 'all' ? `${items.length} sources · about ${Math.round(total / 60)} hours of core reading` : `${items.length} ${items.length === 1 ? 'source' : 'sources'}`}</p>
      <div class="card-grid">${items.map(item => `<article class="panel reading-card">
        <div class="section-kicker"><span class="eyebrow">${esc(readingGroups.find(([id]) => id === item.group)[1])}</span><span class="pill">${item.minutes} min${item.optional ? ' · Optional' : ''}</span></div>
        <h2>${esc(item.title)}</h2><p class="attribution">${esc(item.source)}</p><p>${esc(item.focus)}</p>
        ${item.extra ? `<div class="link-list">${item.extra.map(entry => webLink(entry.url, entry.title, 'source-link')).join('')}</div>` : ''}
        <div class="card-actions">${webLink(item.url, 'Open reading', 'button quiet')}${checkbox('reading', item.id, state.readings[item.id], 'Mark as read')}</div>
      </article>`).join('')}</div>`}`;
}

function textarea(id, title, helper, rows = 4) {
  return `<label class="note-field" for="note-${id}"><strong>${esc(title)}</strong><span class="muted">${esc(helper)}</span></label><textarea id="note-${id}" data-note="${id}" maxlength="6000" rows="${rows}">${esc(state.notes[id])}</textarea>`;
}

function selectCountry(index) {
  return `<label class="select-control">${index === 0 ? 'First country' : 'Second country'}<select data-compare="${index}">${prep.countries.map(item => `<option value="${item.id}" ${comparison[index] === item.id ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}</select></label>`;
}

function compareTable() {
  const countries = comparison.map(id => prep.countries.find(item => item.id === id));
  return `<table><thead><tr><th scope="col">Dimension</th>${countries.map(item => `<th scope="col">${esc(item.name)}</th>`).join('')}</tr></thead><tbody>
    ${[['politics', 'Politics'], ['exposure', 'Economic exposure'], ['security', 'Security'], ['watch', 'Question to test']].map(([id, title]) => `<tr><th scope="row">${title}</th>${countries.map(item => `<td>${esc(item[id])}</td>`).join('')}</tr>`).join('')}
  </tbody></table>`;
}

function showRegion() {
  return `${intro('Country practice', 'Compare how power is organised, what each country depends on and how its security relationships work.')}
    <section class="panel compare-panel"><h2>Compare two countries</h2>
      <p class="muted">The prompts give you a starting point. Verify current facts and test your comparison aloud in 90 seconds.</p>
      <div class="select-row">${selectCountry(0)}${selectCountry(1)}</div><div id="compare-table" class="table-wrap">${compareTable()}</div>
    </section>
    <section class="section-space"><h2>Five country notes</h2><div class="details-list">${prep.countries.map(item => `<details class="panel"><summary>${esc(item.name)}</summary>
      <p>${esc(item.watch)}</p><div class="link-list">${sourceLinks(item.sources)}</div>
      ${textarea(`country-${item.id}`, `${item.name} notes`, 'Current leadership, economic dependencies, security relationships and one dated development.')}
    </details>`).join('')}</div></section>
    <section class="section-space"><h2>Three issue briefs</h2><div class="card-grid">${prep.briefs.map(item => `<article class="panel"><h3>${esc(item.title)}</h3><p>${esc(item.focus)}</p><div class="link-list">${sourceLinks(item.sources)}</div>
      ${textarea(`brief-${item.id}`, 'Brief notes', 'Judgment, two dated facts, one uncertainty and an indicator to watch.')}
    </article>`).join('')}</div></section>`;
}

function formatTime(ms) {
  const seconds = Math.ceil(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function timer(duration, description) {
  return `<div class="timer" aria-label="${esc(description)}"><span class="timer-time" id="timer-time">${formatTime(duration * 1000)}</span>
    <button type="button" class="button quiet" data-timer="toggle" data-duration="${duration}">Start timer</button>
    <button type="button" class="button subtle" data-timer="reset" data-duration="${duration}">Reset</button></div>`;
}

function getScoreSummary(round) {
  const scores = prep.rubric.map(([id]) => state.scores[`${round}/${id}`]).filter(Boolean);
  const total = scores.reduce((sum, score) => sum + score, 0);
  return scores.length === prep.rubric.length ? `${total} / 30` : `${scores.length} of ${prep.rubric.length} rated`;
}

function showMock(option) {
  const round = ['second', 'technical'].includes(option) ? option : 'first';
  const nav = `<nav class="filters" aria-label="Choose a rehearsal">${[['first', '3 Dec recruiter mock'], ['second', '6 Dec recruiter mock'], ['technical', 'Source verification']].map(([id, label]) => `<a href="#mock/${id}" ${id === round ? 'aria-current="true"' : ''}>${label}</a>`).join('')}</nav>`;
  if (round === 'technical') {
    const exercise = prep.exercise;
    return `${intro('Interview rehearsal', 'Practise answering aloud, then review the evidence and delivery of each answer.')}${nav}
      <section class="panel exercise"><p class="eyebrow">Optional exercise · Fictional source packet</p><h2>${esc(exercise.title)}</h2>
        <ol class="packet-list">${exercise.packet.map(([time, claim]) => `<li><strong>${time}</strong><span>${esc(claim)}</span></li>`).join('')}</ol>
        <p>${esc(exercise.instructions)}</p>${timer(720, 'Twelve minute writing timer')}
        ${textarea('technical', 'Your assessment', 'Write your note before opening the review.', 8)}
        <details class="inner-details"><summary>Review your answer</summary><p>${esc(exercise.review)}</p></details>
      </section>`;
  }
  const index = mockIndex[round];
  const question = prep.questions[index];
  const mockTitle = round === 'second' ? 'Second recruiter mock' : 'First recruiter mock';
  return `${intro('Interview rehearsal', 'Allow 30 minutes for the recruiter conversation and 15 minutes for feedback. Run it with a partner or answer the prompts aloud on your own.')}${nav}
    <section class="panel question-panel" aria-label="${mockTitle}">
      <div class="section-kicker"><span class="eyebrow">${mockTitle}</span><span class="pill">Question ${index + 1} of ${prep.questions.length}</span></div>
      <h2>${esc(question.title)}</h2>${timer(90, 'Ninety second answer timer')}
      <details class="inner-details" ${round === 'second' ? 'open' : ''}><summary>Follow-up question</summary><p>${esc(question.probe)}</p></details>
      <details class="inner-details"><summary>Answer prompts</summary><p>${esc(question.coach)}</p>${index === 0 ? `<p class="example-answer">${esc(prep.opening)}</p>` : ''}</details>
      <div class="question-buttons"><button class="button quiet" type="button" data-question="-1" ${index === 0 ? 'disabled' : ''}>← Previous</button>
      ${index + 1 < prep.questions.length ? '<button type="button" class="button primary" data-question="1">Next question →</button>' : '<a class="button primary" href="#scorecard">Open scorecard ↓</a>'}</div>
    </section>
    <section id="scorecard" class="panel section-space" aria-label="Scorecard"><div class="section-kicker"><h2>Scorecard and debrief</h2><strong class="pill" id="score-total">${getScoreSummary(round)}</strong></div>
      <p class="muted">Score each dimension from 1 to 5. A 1 is vague, a 3 is relevant but incomplete, and a 5 is specific and clear. Use 24/30 and no score below 3 as a practice target.</p>
      <div class="rating-grid">${prep.rubric.map(([id, label]) => { const key = `${round}/${id}`; return `<label class="select-control rating">${esc(label)}<select data-score="${key}"><option value="">Choose score</option>${[1, 2, 3, 4, 5].map(value => `<option value="${value}" ${state.scores[key] === value ? 'selected' : ''}>${value}</option>`).join('')}</select></label>`; }).join('')}</div>
      ${textarea(`mock-${round}`, 'Three changes to practise', 'For each weak answer, record what was unclear and one concrete improvement.')}
      ${round === 'second' ? `<p class="muted first-score">First mock score · ${getScoreSummary('first')}</p>` : ''}
    </section>`;
}

function showNotes() {
  return `${intro('Interview notes', 'Keep a short reference sheet with your opening, four examples, one regional assessment and questions for the recruiter.')}
    <div class="note-actions"><button class="button primary" type="button" data-action="print">Print reference sheet</button>
      <button class="button quiet" type="button" data-action="export">Download progress backup</button>
      <label class="button quiet file-label">Restore a backup<input type="file" data-import accept=".json,application/json"></label>
    </div>
    <p class="muted print-hidden">${storageError ? 'Browser storage is unavailable. Download a backup to keep your work.' : 'Notes, scores and progress are saved in this browser. A backup lets you transfer them to another browser or device.'}</p>
    ${prep.notes.map(([id, label, helper]) => `<section class="panel note-block">${textarea(id, label, helper)}<pre class="print-note" data-print-note="${id}">${esc(state.notes[id])}</pre></section>`).join('')}`;
}

function showVacancy() {
  const { workday } = window.BRIEFING;
  return `${intro('Vacancy and prep files', 'Read the vacancy summary and find the original listing and prep documents.')}
    <section class="panel vacancy-feature"><p class="eyebrow">Janes · Croydon</p><h2>Research Analyst (Central Asia and CIS)</h2>
      <p>Open-source research on five Central Asian countries, with additional Russia and CIS coverage. The role covers country profiles, current risk assessments and event verification.</p>
      <div class="card-actions"><a class="button primary" href="vacancy.html">Saved vacancy summary</a>${webLink(prep.vacancyUrl, 'Original Glassdoor listing', 'button quiet')}</div>
    </section>
    <section class="panel section-space vacancy-feature" aria-labelledby="workday-title">
      <h2 id="workday-title">An illustrative workday</h2>
      <p class="muted">An example based on the vacancy and Janes’s published research workflow.</p>
      ${workday.stages.map(([title, text]) => `<h3>${esc(title)}</h3><p>${esc(text)}</p>`).join('')}
      <h3>Central Asia example</h3>
      <p>${esc(workday.example)}</p>
      <h3>Further reading</h3>
      ${referenceLinks(workday.sources)}
    </section>
    <section class="section-space panel"><h2>Word documents</h2><p>The interview pack and reading guide are available to invited collaborators on GitHub.</p><a class="button quiet" href="https://github.com/ErenArbatli/janes-interview-prep/tree/main/site/documents" target="_blank" rel="noopener noreferrer">Open Word files on GitHub ↗</a></section>`;
}

const views = { today: showToday, schedule: showSchedule, briefing: showBriefing, reading: showReading, region: showRegion, mock: showMock, notes: showNotes, vacancy: showVacancy };

function render({ focus = false } = {}) {
  const [id, option] = route();
  document.body.dataset.view = id;
  document.querySelectorAll('[data-nav]').forEach(link => {
    if (link.dataset.nav === id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  main.innerHTML = views[id](option);
  if (focus) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function updateProgress() {
  const today = document.querySelector('#today-progress');
  if (today) {
    const core = prep.readings.filter(item => !item.optional);
    today.innerHTML = progress(Object.keys(state.tasks).length, taskKeys.size, 'Plan tasks') +
      progress(core.filter(item => state.readings[item.id]).length, core.length, 'Core readings');
  }
  for (const badge of main.querySelectorAll('[data-completion]')) {
    const day = prep.days.find(item => item.date === badge.dataset.completion);
    badge.textContent = `${numberDone(day)}/${day.tasks.length}`;
  }
}

function resetClock(duration = clock.duration) {
  clearInterval(clock.interval);
  clock.interval = null;
  clock.duration = duration;
  clock.remaining = duration * 1000;
  clock.endsAt = 0;
  paintClock();
}

function paintClock() {
  const display = document.querySelector('#timer-time');
  if (!display) return;
  display.textContent = formatTime(clock.remaining);
  document.querySelector('[data-timer="toggle"]').textContent = clock.interval ? 'Pause' : clock.remaining === clock.duration * 1000 || clock.remaining === 0 ? 'Start timer' : 'Resume';
}

function tick() {
  clock.remaining = Math.max(0, clock.endsAt - Date.now());
  if (clock.remaining === 0) {
    clearInterval(clock.interval);
    clock.interval = null;
    announce('Time is up.');
  }
  paintClock();
}

function changeTimer(action, duration) {
  if (action === 'reset' || clock.duration !== duration) resetClock(duration);
  if (action === 'reset') return;
  if (clock.interval) {
    tick();
    clearInterval(clock.interval);
    clock.interval = null;
    paintClock();
  } else {
    if (clock.remaining === 0) clock.remaining = duration * 1000;
    clock.endsAt = Date.now() + clock.remaining;
    clock.interval = setInterval(tick, 250);
    tick();
  }
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `janes-prep-backup-${todayInLondon()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function importBackup(input) {
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  try {
    if (file.size > 1_000_000) throw new Error('Backup too large');
    const imported = validateState(JSON.parse(await file.text()));
    if (Object.values(state).some(value => typeof value === 'object' && Object.keys(value).length) &&
      !confirm('Replace this browser’s notes, scores and progress with the selected backup?')) return;
    state = imported;
    save();
    render();
    announce('Backup restored.');
  } catch {
    announce('Could not restore this file. Choose a backup downloaded from this hub.');
  }
}

main.addEventListener('change', async event => {
  const control = event.target;
  const { task, reading, score, compare } = control.dataset;
  if (task || reading) {
    const map = task ? state.tasks : state.readings;
    const key = task || reading;
    if (control.checked) map[key] = true;
    else delete map[key];
    save();
    updateProgress();
  } else if (score) {
    if (control.value) state.scores[score] = Number(control.value);
    else delete state.scores[score];
    save();
    document.querySelector('#score-total').textContent = getScoreSummary(score.split('/')[0]);
  } else if (compare !== undefined) {
    comparison[Number(compare)] = control.value;
    document.querySelector('#compare-table').innerHTML = compareTable();
  } else if ('import' in control.dataset) {
    await importBackup(control);
  }
});

main.addEventListener('input', event => {
  const { note } = event.target.dataset;
  if (!note) return;
  const value = event.target.value;
  if (value) state.notes[note] = value;
  else delete state.notes[note];
  const printNote = main.querySelector(`[data-print-note="${note}"]`);
  if (printNote) printNote.textContent = value;
  save();
});

main.addEventListener('click', event => {
  const scorecard = event.target.closest('a[href="#scorecard"]');
  if (scorecard) {
    event.preventDefault();
    document.querySelector('#scorecard').scrollIntoView({ block: 'start' });
  }
  const button = event.target.closest('button');
  if (!button) return;
  const { timer: timerAction, duration, question, action } = button.dataset;
  if (timerAction) changeTimer(timerAction, Number(duration));
  if (question) {
    const round = route()[1] === 'second' ? 'second' : 'first';
    mockIndex[round] += Number(question);
    resetClock(90);
    render();
    const heading = main.querySelector('.question-panel h2');
    heading.tabIndex = -1;
    heading.focus();
  }
  if (action === 'print') window.print();
  if (action === 'export') exportBackup();
});

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') return;
  const duration = route()[1] === 'technical' ? 720 : 90;
  resetClock(duration);
  render({ focus: true });
});

document.querySelector('#interview-date').textContent = displayDate(INTERVIEW, { day: 'numeric', month: 'long', year: 'numeric' });
document.querySelector('#last-updated').textContent = `Updated ${displayDate(prep.lastUpdated, { day: 'numeric', month: 'long', year: 'numeric' })}`;
resetClock(route()[1] === 'technical' ? 720 : 90);
render();
