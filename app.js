(function () {
  'use strict';

  const STORAGE_KEY = 'prephire_portal_state_v1';
  const DATA = window.PREPHIRE_DATA || {};

  const defaultState = {
    theme: 'light',
    activeView: 'dashboard',
    jobs: {
      search: '',
      type: 'All',
      mode: 'All',
      tab: 'all', // all | saved | applied
      savedIds: [],
      applications: {}, // jobId -> { status, appliedAt }
      customJobs: []
    },
    prep: {
      category: 'aptitude', // aptitude | dsa | technical | hr
      readNotes: [],
      quizState: {} // category -> { index, selected, answers: { qId: optionIndex }, finished }
    },
    companies: {
      search: '',
      difficulty: 'All',
      showMatrix: false,
      selectedId: (DATA.companies && DATA.companies[0] && DATA.companies[0].id) || ''
    },
    dsa: {
      search: '',
      difficulty: 'All',
      status: 'All',
      company: 'All',
      openTopics: ['arrays-hashing', 'two-pointers-window'],
      solvedIds: [],
      starredIds: [],
      notes: {} // problemId -> text
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        jobs: { ...defaultState.jobs, ...(parsed.jobs || {}) },
        prep: { ...defaultState.prep, ...(parsed.prep || {}) },
        companies: { ...defaultState.companies, ...(parsed.companies || {}) },
        dsa: { ...defaultState.dsa, ...(parsed.dsa || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2600);
  }

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const isDark = state.theme === 'dark';
    const sunSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    const moonSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    const iconEl = document.getElementById('themeIcon');
    const labelEl = document.getElementById('themeLabel');
    const mobileBtn = document.getElementById('mobileThemeBtn');
    if (iconEl) iconEl.innerHTML = isDark ? sunSvg : moonSvg;
    if (labelEl) labelEl.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    if (mobileBtn) mobileBtn.innerHTML = isDark ? sunSvg : moonSvg;
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  }

  /* ---------------- Metrics & Navigation ---------------- */
  function getAllJobs() {
    return [...(state.jobs.customJobs || []), ...(DATA.jobs || [])];
  }

  function getAllDsaProblems() {
    return (DATA.dsaTopics || []).flatMap(t => t.problems.map(p => ({ ...p, topicId: t.id, topicTitle: t.title })));
  }

  function getTotalNotesCount() {
    return Object.values(DATA.prep || {}).reduce((acc, cat) => acc + (cat.notes ? cat.notes.length : 0), 0);
  }

  function getTotalQuizzesCount() {
    return Object.values(DATA.prep || {}).reduce((acc, cat) => acc + (cat.quizzes ? cat.quizzes.length : 0), 0);
  }

  function getQuizStats() {
    let answered = 0;
    let correct = 0;
    Object.entries(DATA.prep || {}).forEach(([catKey, cat]) => {
      const qs = (state.prep.quizState && state.prep.quizState[catKey]) || { answers: {} };
      (cat.quizzes || []).forEach(q => {
        if (qs.answers && qs.answers[q.id] !== undefined) {
          answered += 1;
          if (qs.answers[q.id] === q.answerIndex) correct += 1;
        }
      });
    });
    return { answered, correct, total: getTotalQuizzesCount() };
  }

  function computeMetrics() {
    const allProblems = getAllDsaProblems();
    const dsaTotal = allProblems.length;
    const dsaSolved = state.dsa.solvedIds.length;
    const dsaPct = dsaTotal ? Math.round((dsaSolved / dsaTotal) * 100) : 0;

    const totalNotes = getTotalNotesCount();
    const notesRead = state.prep.readNotes.length;
    const notesPct = totalNotes ? Math.round((notesRead / totalNotes) * 100) : 0;

    const quiz = getQuizStats();
    const quizPct = quiz.total ? Math.round((quiz.answered / quiz.total) * 100) : 0;

    const jobsApplied = Object.keys(state.jobs.applications).length;
    const jobsSaved = state.jobs.savedIds.length;
    const jobsTargetPct = Math.min(100, jobsApplied * 20);

    const readiness = Math.round(dsaPct * 0.45 + notesPct * 0.25 + quizPct * 0.2 + jobsTargetPct * 0.1);

    return {
      allProblems,
      dsaTotal,
      dsaSolved,
      dsaPct,
      totalNotes,
      notesRead,
      notesPct,
      quiz,
      jobsApplied,
      jobsSaved,
      readiness
    };
  }

  function updateSidebarStats() {
    const m = computeMetrics();
    document.getElementById('navJobsCount').textContent = getAllJobs().length;
    document.getElementById('navDsaProgress').textContent = `${m.dsaPct}%`;
    document.getElementById('sidebarReadiness').textContent = `${m.readiness}%`;
    document.getElementById('sidebarReadinessBar').style.width = `${m.readiness}%`;
    document.getElementById('sidebarSummaryText').textContent =
      `${m.dsaSolved}/${m.dsaTotal} DSA • ${m.notesRead}/${m.totalNotes} notes • ${m.jobsApplied} applied`;
  }

  const VIEW_META = {
    dashboard: {
      title: 'Overview',
      subtitle: 'Your unified command center for jobs, company hiring patterns, prep notes & DSA.'
    },
    jobs: {
      title: 'Job Portal',
      subtitle: 'Discover curated fresher & early-career roles, save opportunities, and track applications.'
    },
    prep: {
      title: 'Preparation Hub',
      subtitle: 'Structured study notes and interactive practice quizzes for Aptitude, DSA, Core CS, and HR.'
    },
    companies: {
      title: 'Companies Hiring Process',
      subtitle: 'Detailed exam patterns, eligibility criteria, round-wise syllabus & prep tips.'
    },
    dsa: {
      title: 'Dedicated DSA Topic-Wise Sheet',
      subtitle: 'Master high-frequency coding patterns with progress tracking, intuition, and revision stars.'
    }
  };

  function setView(viewName) {
    if (!VIEW_META[viewName]) return;
    state.activeView = viewName;
    saveState();

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.view').forEach(sec => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    document.getElementById('pageTitle').textContent = VIEW_META[viewName].title;
    document.getElementById('pageSubtitle').textContent = VIEW_META[viewName].subtitle;

    closeMobileSidebar();
    renderCurrentView();
  }

  function renderCurrentView() {
    updateSidebarStats();
    switch (state.activeView) {
      case 'dashboard': renderDashboard(); break;
      case 'jobs': renderJobs(); break;
      case 'prep': renderPrep(); break;
      case 'companies': renderCompanies(); break;
      case 'dsa': renderDsa(); break;
    }
  }

  /* ---------------- Modal ---------------- */
  function openModal({ eyebrow = '', title = '', bodyHtml = '', footerHtml = '' }) {
    document.getElementById('modalEyebrow').textContent = eyebrow;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalFooter').innerHTML = footerHtml;
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  /* ---------------- Dashboard View (Technical Overview) ---------------- */
  function renderDashboard() {
    const m = computeMetrics();
    const el = document.getElementById('view-dashboard');
    const featuredProblem = m.allProblems.find(p => !state.dsa.solvedIds.includes(p.id)) || m.allProblems[0];
    const appliedEntries = Object.entries(state.jobs.applications);
    const quizAccPct = m.quiz.answered ? Math.round((m.quiz.correct / m.quiz.answered) * 100) : 0;
    const topCompanies = (DATA.companies || []).slice(0, 6);

    const statusBadgeClass = {
      'Applied': 'badge-primary',
      'Online Assessment': 'badge-accent',
      'Interviewing': 'badge-warning',
      'Offer': 'badge-success',
      'Rejected': 'badge-danger'
    };

    el.innerHTML = `
      <div class="tech-hero">
        <svg class="tech-hero-circuit" viewBox="0 0 800 240" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 45 H180 L215 80 H390 L420 50 H650 L690 90 H800" fill="none" stroke="#38bdf8" stroke-width="1.4"/>
          <path d="M0 190 H140 L175 155 H460 L500 195 H800" fill="none" stroke="#818cf8" stroke-width="1.4"/>
          <circle cx="215" cy="80" r="4" fill="#38bdf8"/>
          <circle cx="420" cy="50" r="4" fill="#34d399"/>
          <circle cx="500" cy="195" r="4" fill="#818cf8"/>
          <circle cx="690" cy="90" r="4" fill="#38bdf8"/>
        </svg>

        <div class="tech-hero-content">
          <div>
            <div class="tech-terminal-bar">
              <span class="tech-dot"></span>
              <span>~/prephire/overview</span>
              <span style="opacity:0.5;">|</span>
              <span>READINESS: ${m.readiness}%</span>
            </div>
            <h2>Engineering Career &amp; Interview Command Center</h2>
            <p>Unified technical workspace for tracking job applications, mastering Aptitude, CS Core &amp; HR prep, decoding company exam patterns, and conquering your topic-wise DSA sheet.</p>
            <div class="tag-row">
              <button class="btn btn-primary" data-goto="dsa">Launch DSA Sheet</button>
              <button class="btn btn-secondary" data-goto="jobs" style="background:rgba(255,255,255,0.1); color:#f8fafc; border-color:rgba(148,163,184,0.3);">Explore ${getAllJobs().length} Jobs</button>
              <button class="btn btn-secondary" data-goto="companies" style="background:rgba(255,255,255,0.06); color:#7dd3fc; border-color:rgba(56,189,248,0.3);">Company Exam Patterns</button>
            </div>
          </div>

          <div class="tech-telemetry-box">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-family:var(--font-mono); font-size:11.5px; color:#7dd3fc; font-weight:600;">SYSTEM TELEMETRY</span>
              <span style="font-family:var(--font-mono); font-size:12px; color:#34d399;">${m.readiness}% READY</span>
            </div>
            <div class="tech-telemetry-row">
              <div class="tech-telemetry-label"><span>DSA_SHEET</span><span>${m.dsaSolved}/${m.dsaTotal} (${m.dsaPct}%)</span></div>
              <div class="progress-track" style="background:rgba(148,163,184,0.2);"><div class="progress-fill" style="width:${m.dsaPct}%"></div></div>
            </div>
            <div class="tech-telemetry-row">
              <div class="tech-telemetry-label"><span>PREP_NOTES</span><span>${m.notesRead}/${m.totalNotes} (${m.notesPct}%)</span></div>
              <div class="progress-track" style="background:rgba(148,163,184,0.2);"><div class="progress-fill success" style="width:${m.notesPct}%"></div></div>
            </div>
            <div class="tech-telemetry-row">
              <div class="tech-telemetry-label"><span>QUIZ_ACCURACY</span><span>${m.quiz.correct}/${m.quiz.answered || 0} (${quizAccPct}%)</span></div>
              <div class="progress-track" style="background:rgba(148,163,184,0.2);"><div class="progress-fill" style="width:${quizAccPct}%"></div></div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom: 20px;">
        <div class="card stat-card tech-stat-card">
          <span class="tech-mono-tag">[01 // DSA_SHEET]</span>
          <span class="stat-value">${m.dsaSolved} / ${m.dsaTotal}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${m.dsaPct}%"></div></div>
          <span class="stat-sub">${state.dsa.starredIds.length} starred for revision</span>
        </div>
        <div class="card stat-card tech-stat-card success">
          <span class="tech-mono-tag" style="color:var(--success);">[02 // STUDY_NOTES]</span>
          <span class="stat-value">${m.notesRead} / ${m.totalNotes}</span>
          <div class="progress-track"><div class="progress-fill success" style="width:${m.notesPct}%"></div></div>
          <span class="stat-sub">Aptitude, DSA, Technical &amp; HR</span>
        </div>
        <div class="card stat-card tech-stat-card accent">
          <span class="tech-mono-tag" style="color:var(--accent);">[03 // QUIZ_ENGINE]</span>
          <span class="stat-value">${m.quiz.correct} / ${m.quiz.answered || 0}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${quizAccPct}%"></div></div>
          <span class="stat-sub">${m.quiz.answered} of ${m.quiz.total} MCQs attempted</span>
        </div>
        <div class="card stat-card tech-stat-card warning">
          <span class="tech-mono-tag" style="color:var(--warning);">[04 // JOB_PIPELINE]</span>
          <span class="stat-value">${m.jobsApplied}</span>
          <div class="progress-track"><div class="progress-fill success" style="width:${Math.min(100, m.jobsApplied * 20)}%"></div></div>
          <span class="stat-sub">${m.jobsSaved} saved • ${getAllJobs().length} active roles</span>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom: 20px;">
        <div class="card tech-ide-card">
          <div class="tech-ide-bar">
            <div class="tech-window-dots">
              <span style="background:#ef4444;"></span>
              <span style="background:#f59e0b;"></span>
              <span style="background:#10b981;"></span>
              <span style="margin-left:8px; color:#94a3b8;">target_problem.algo</span>
            </div>
            <span class="badge ${featuredProblem.difficulty === 'Easy' ? 'badge-success' : featuredProblem.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger'}">${escapeHtml(featuredProblem.difficulty)}</span>
          </div>
          <div class="tech-ide-body">
            <p style="font-size:17px; font-weight:700; margin-bottom:4px;">${escapeHtml(featuredProblem.title)}</p>
            <p style="color:var(--text-muted); font-size:12.8px; margin-bottom:10px; font-family:var(--font-mono);">
              ${escapeHtml(featuredProblem.topicTitle)} • ${escapeHtml(featuredProblem.pattern)} • ${escapeHtml(featuredProblem.complexity)}
            </p>
            <p style="font-size:13px; color:var(--text-muted); margin-bottom:12px;">${escapeHtml(featuredProblem.intuition)}</p>
            <pre class="code-block" style="margin-bottom:14px;">${escapeHtml(featuredProblem.pseudocode)}</pre>
            <div class="tag-row" style="margin-bottom:14px;">
              ${featuredProblem.companies.map(c => `<span class="badge badge-neutral">${escapeHtml(c)}</span>`).join('')}
            </div>
            <div class="tag-row">
              <button class="btn btn-primary btn-sm" id="dashSolveBtn" data-prob="${featuredProblem.id}">Open Full Approach</button>
              <button class="btn btn-secondary btn-sm" data-goto="dsa">View All ${m.dsaTotal} Problems</button>
            </div>
          </div>
        </div>

        <div class="card" style="display:flex; flex-direction:column; gap:14px;">
          <div class="section-header" style="margin-bottom:0;">
            <div>
              <span class="tech-mono-tag">[MODULES // QUICK_ACCESS]</span>
              <h3 class="section-title">Preparation &amp; Hiring Modules</h3>
            </div>
            <span class="badge badge-primary">4 Core Pillars</span>
          </div>
          <div style="display:flex; flex-direction:column; gap:9px;">
            <button class="quiz-option" data-goto="prep" data-prep-cat="aptitude" style="margin:0; justify-content:space-between;">
              <span><strong>Aptitude &amp; Reasoning</strong><br><small style="color:var(--text-muted);">Quantitative shortcuts, probability &amp; timed MCQs</small></span>
              <span class="badge badge-accent">Practice →</span>
            </button>
            <button class="quiz-option" data-goto="prep" data-prep-cat="technical" style="margin:0; justify-content:space-between;">
              <span><strong>Technical Core (OS, DBMS, CN, OOPs)</strong><br><small style="color:var(--text-muted);">ACID, deadlocks, SQL queries &amp; networking</small></span>
              <span class="badge badge-primary">Study →</span>
            </button>
            <button class="quiz-option" data-goto="prep" data-prep-cat="hr" style="margin:0; justify-content:space-between;">
              <span><strong>HR &amp; Behavioral (STAR)</strong><br><small style="color:var(--text-muted);">Structured answers, leadership &amp; conflict scenarios</small></span>
              <span class="badge badge-success">Prepare →</span>
            </button>
          </div>

          <div style="padding-top:10px; border-top:1px solid var(--border);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <span class="tech-mono-tag">[COMPANIES // HIRING_PATTERNS]</span>
              <button class="ghost-btn-sm" data-goto="companies" style="color:var(--primary);">View all ${(DATA.companies || []).length} →</button>
            </div>
            <div class="tag-row">
              ${topCompanies.map(c => `
                <button class="btn btn-secondary btn-sm dash-comp-chip" data-comp-id="${c.id}">
                  <strong>${escapeHtml(c.short)}</strong> ${escapeHtml(c.name.split('(')[0].trim())}
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-header">
          <div>
            <span class="tech-mono-tag">[PIPELINE // APPLICATION_TRACKER]</span>
            <h3 class="section-title">Active Job Applications</h3>
          </div>
          <button class="btn btn-secondary btn-sm" data-goto="jobs">Browse Job Portal</button>
        </div>
        ${appliedEntries.length === 0 ? `
          <div class="empty-state" style="padding:26px;">
            <p>No active applications logged yet. Visit the <strong>Job Portal</strong> to apply and track interview stages.</p>
          </div>
        ` : `
          <div style="overflow-x:auto;">
            <table class="pattern-table">
              <thead>
                <tr>
                  <th>Role</th>
                  <th>Company</th>
                  <th>CTC</th>
                  <th>Applied On</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                ${appliedEntries.map(([jobId, app]) => {
                  const job = getAllJobs().find(j => j.id === jobId);
                  if (!job) return '';
                  return `
                    <tr>
                      <td><strong>${escapeHtml(job.role)}</strong></td>
                      <td>${escapeHtml(job.company)}</td>
                      <td>${escapeHtml(job.ctc)}</td>
                      <td>${escapeHtml(app.appliedAt)}</td>
                      <td>
                        <select class="select-control dash-app-status" data-job-id="${job.id}" style="padding:5px 9px;">
                          ${['Applied', 'Online Assessment', 'Interviewing', 'Offer', 'Rejected'].map(st =>
                            `<option value="${st}" ${app.status === st ? 'selected' : ''}>${st}</option>`
                          ).join('')}
                        </select>
                        <span class="badge ${statusBadgeClass[app.status] || 'badge-neutral'}" style="margin-left:6px;">${escapeHtml(app.status)}</span>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    el.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.prepCat) {
          state.prep.category = btn.dataset.prepCat;
        }
        setView(btn.dataset.goto);
      });
    });

    el.querySelectorAll('.dash-comp-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.companies.selectedId = btn.dataset.compId;
        setView('companies');
      });
    });

    const solveBtn = document.getElementById('dashSolveBtn');
    if (solveBtn) {
      solveBtn.addEventListener('click', () => {
        openProblemModal(solveBtn.dataset.prob);
      });
    }

    el.querySelectorAll('.dash-app-status').forEach(sel => {
      sel.addEventListener('change', () => {
        state.jobs.applications[sel.dataset.jobId].status = sel.value;
        saveState();
        showToast(`Updated stage to "${sel.value}"`);
        renderDashboard();
      });
    });
  }

  /* ---------------- Job Portal View ---------------- */
  function renderJobs() {
    const el = document.getElementById('view-jobs');
    const jobs = getAllJobs();
    const { search, type, mode, tab, savedIds, applications } = state.jobs;
    const q = search.trim().toLowerCase();

    const filtered = jobs.filter(job => {
      if (tab === 'saved' && !savedIds.includes(job.id)) return false;
      if (tab === 'applied' && !applications[job.id]) return false;
      if (type !== 'All' && job.type !== type) return false;
      if (mode !== 'All' && job.mode !== mode) return false;
      if (q) {
        const hay = `${job.role} ${job.company} ${job.location} ${job.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
        <div class="tabs-bar" style="margin-bottom:0;">
          <button class="tab-btn ${tab === 'all' ? 'active' : ''}" data-jtab="all">All Openings (${jobs.length})</button>
          <button class="tab-btn ${tab === 'saved' ? 'active' : ''}" data-jtab="saved">Saved (${savedIds.length})</button>
          <button class="tab-btn ${tab === 'applied' ? 'active' : ''}" data-jtab="applied">Applied (${Object.keys(applications).length})</button>
        </div>
        <button class="btn btn-primary btn-sm" id="addCustomJobBtn">+ Add Job Opening</button>
      </div>

      <div class="filter-bar">
        <input id="jobSearchInput" class="input-control" type="search" placeholder="Search role, company, or skill (e.g. Java, React, TCS)..." value="${escapeHtml(search)}" />
        <select id="jobTypeFilter" class="select-control">
          <option value="All" ${type === 'All' ? 'selected' : ''}>All Job Types</option>
          <option value="Full-Time" ${type === 'Full-Time' ? 'selected' : ''}>Full-Time</option>
          <option value="Internship" ${type === 'Internship' ? 'selected' : ''}>Internship</option>
        </select>
        <select id="jobModeFilter" class="select-control">
          <option value="All" ${mode === 'All' ? 'selected' : ''}>All Work Modes</option>
          <option value="Remote" ${mode === 'Remote' ? 'selected' : ''}>Remote</option>
          <option value="Hybrid" ${mode === 'Hybrid' ? 'selected' : ''}>Hybrid</option>
          <option value="On-site" ${mode === 'On-site' ? 'selected' : ''}>On-site</option>
        </select>
      </div>

      ${filtered.length === 0 ? `
        <div class="empty-state">
          <h3>No matching jobs found</h3>
          <p style="margin-top:6px;">Try clearing your search or changing filters.</p>
        </div>
      ` : `
        <div class="grid-2">
          ${filtered.map(job => {
            const isSaved = savedIds.includes(job.id);
            const app = applications[job.id];
            return `
              <article class="card card-interactive job-card">
                <div class="job-card-head">
                  <div class="job-title-row">
                    <div class="company-logo-box">${escapeHtml(job.logo)}</div>
                    <div>
                      <div class="job-role">${escapeHtml(job.role)}</div>
                      <div class="job-company">${escapeHtml(job.company)} • ${escapeHtml(job.location)}</div>
                    </div>
                  </div>
                  <button class="icon-btn job-save-btn ${isSaved ? 'active' : ''}" data-job-id="${job.id}" title="${isSaved ? 'Remove bookmark' : 'Save job'}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
                  </button>
                </div>

                <div class="tag-row">
                  <span class="badge ${job.type === 'Internship' ? 'badge-accent' : 'badge-primary'}">${escapeHtml(job.type)}</span>
                  <span class="badge badge-neutral">${escapeHtml(job.mode)}</span>
                  <span class="badge badge-success">${escapeHtml(job.ctc)}</span>
                  ${app ? `<span class="badge badge-warning">Status: ${escapeHtml(app.status)}</span>` : ''}
                </div>

                <p style="color:var(--text-muted); font-size:13px;">${escapeHtml(job.summary)}</p>

                <div class="job-meta-grid">
                  <div><strong>Batch/Exp:</strong> ${escapeHtml(job.experience)}</div>
                  <div><strong>Deadline:</strong> ${escapeHtml(job.deadline)}</div>
                </div>

                <div class="tag-row">
                  ${job.tags.map(t => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join('')}
                </div>

                <div class="job-card-footer">
                  <button class="btn btn-secondary btn-sm job-details-btn" data-job-id="${job.id}">View Details &amp; Rounds</button>
                  <button class="btn ${app ? 'btn-success' : 'btn-primary'} btn-sm job-apply-btn" data-job-id="${job.id}">
                    ${app ? '✓ Applied (' + escapeHtml(app.status) + ')' : 'Apply Now'}
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    el.querySelectorAll('[data-jtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.jobs.tab = btn.dataset.jtab;
        saveState();
        renderJobs();
      });
    });

    const searchInp = document.getElementById('jobSearchInput');
    searchInp.addEventListener('input', e => {
      state.jobs.search = e.target.value;
      saveState();
      renderJobs();
      const restored = document.getElementById('jobSearchInput');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });

    document.getElementById('jobTypeFilter').addEventListener('change', e => {
      state.jobs.type = e.target.value;
      saveState();
      renderJobs();
    });

    document.getElementById('jobModeFilter').addEventListener('change', e => {
      state.jobs.mode = e.target.value;
      saveState();
      renderJobs();
    });

    el.querySelectorAll('.job-save-btn').forEach(btn => {
      btn.addEventListener('click', () => toggleSaveJob(btn.dataset.jobId));
    });

    el.querySelectorAll('.job-apply-btn').forEach(btn => {
      btn.addEventListener('click', () => applyToJob(btn.dataset.jobId));
    });

    el.querySelectorAll('.job-details-btn').forEach(btn => {
      btn.addEventListener('click', () => openJobModal(btn.dataset.jobId));
    });

    document.getElementById('addCustomJobBtn').addEventListener('click', openAddJobModal);
  }

  function openAddJobModal() {
    openModal({
      eyebrow: 'Job Portal',
      title: 'Add Job Opening to Tracker',
      bodyHtml: `
        <div class="grid-2">
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Role Title *</label>
            <input id="newJobRole" class="input-control" style="width:100%;" placeholder="e.g. Backend SDE-1" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Company Name *</label>
            <input id="newJobCompany" class="input-control" style="width:100%;" placeholder="e.g. Razorpay" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Location</label>
            <input id="newJobLocation" class="input-control" style="width:100%;" placeholder="e.g. Bengaluru / Remote" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">CTC / Stipend</label>
            <input id="newJobCtc" class="input-control" style="width:100%;" placeholder="e.g. ₹14–18 LPA" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Job Type</label>
            <select id="newJobType" class="select-control" style="width:100%;">
              <option value="Full-Time">Full-Time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Work Mode</label>
            <select id="newJobMode" class="select-control" style="width:100%;">
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
            </select>
          </div>
        </div>
        <div>
          <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Skills (comma separated)</label>
          <input id="newJobTags" class="input-control" style="width:100%;" placeholder="Java, DSA, SQL, React" />
        </div>
        <div>
          <label style="display:block; font-size:12px; font-weight:600; margin-bottom:4px;">Eligibility &amp; Summary</label>
          <textarea id="newJobSummary" class="input-control" rows="2" style="width:100%;" placeholder="Brief role description or eligibility criteria..."></textarea>
        </div>
      `,
      footerHtml: `
        <button class="btn btn-secondary" id="cancelAddJobBtn">Cancel</button>
        <button class="btn btn-primary" id="saveAddJobBtn">Publish Opening</button>
      `
    });

    document.getElementById('cancelAddJobBtn').addEventListener('click', closeModal);
    document.getElementById('saveAddJobBtn').addEventListener('click', () => {
      const role = document.getElementById('newJobRole').value.trim();
      const company = document.getElementById('newJobCompany').value.trim();
      if (!role || !company) {
        showToast('Please enter both Role Title and Company Name');
        return;
      }
      const tagsRaw = document.getElementById('newJobTags').value;
      const tags = tagsRaw ? tagsRaw.split(',').map(s => s.trim()).filter(Boolean) : ['DSA', 'Core CS'];
      const newJob = {
        id: 'custom-job-' + Date.now(),
        role,
        company,
        logo: company.slice(0, 2).toUpperCase(),
        location: document.getElementById('newJobLocation').value.trim() || 'India',
        mode: document.getElementById('newJobMode').value,
        type: document.getElementById('newJobType').value,
        experience: 'Custom Entry',
        ctc: document.getElementById('newJobCtc').value.trim() || 'Competitive',
        posted: 'Just now',
        deadline: 'Open',
        tags,
        eligibility: 'Refer to job summary and company criteria.',
        summary: document.getElementById('newJobSummary').value.trim() || `${role} opening at ${company}.`,
        responsibilities: ['Contribute to engineering deliverables and problem-solving rounds.'],
        hiringSteps: ['Application Screening', 'Online Assessment', 'Technical & HR Interviews']
      };
      state.jobs.customJobs = state.jobs.customJobs || [];
      state.jobs.customJobs.unshift(newJob);
      saveState();
      closeModal();
      showToast(`Added "${role}" at ${company}`);
      renderCurrentView();
    });
  }

  function toggleSaveJob(jobId) {
    const idx = state.jobs.savedIds.indexOf(jobId);
    if (idx >= 0) {
      state.jobs.savedIds.splice(idx, 1);
      showToast('Removed from saved jobs');
    } else {
      state.jobs.savedIds.push(jobId);
      showToast('Job bookmarked');
    }
    saveState();
    renderCurrentView();
  }

  function applyToJob(jobId) {
    if (state.jobs.applications[jobId]) {
      openJobModal(jobId);
      return;
    }
    const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    state.jobs.applications[jobId] = { status: 'Applied', appliedAt: today };
    saveState();
    showToast('Application recorded in your tracker!');
    renderCurrentView();
  }

  function openJobModal(jobId) {
    const job = getAllJobs().find(j => j.id === jobId);
    if (!job) return;
    const app = state.jobs.applications[job.id];
    const matchingCompany = (DATA.companies || []).find(c => c.name.toLowerCase().includes(job.company.toLowerCase()));

    openModal({
      eyebrow: `${job.company} • ${job.type} • ${job.mode}`,
      title: job.role,
      bodyHtml: `
        <div class="tag-row">
          <span class="badge badge-success">${escapeHtml(job.ctc)}</span>
          <span class="badge badge-neutral">${escapeHtml(job.location)}</span>
          <span class="badge badge-primary">${escapeHtml(job.experience)}</span>
          <span class="badge badge-warning">Deadline: ${escapeHtml(job.deadline)}</span>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Role Summary</h4>
          <p style="color:var(--text-muted);">${escapeHtml(job.summary)}</p>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Eligibility Criteria</h4>
          <p style="color:var(--text-muted);">${escapeHtml(job.eligibility)}</p>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Key Responsibilities</h4>
          <ul class="note-points">${job.responsibilities.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ul>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Hiring Process Stages</h4>
          <div class="tag-row">
            ${job.hiringSteps.map((s, i) => `<span class="badge badge-neutral">${i + 1}. ${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
        ${app ? `
          <div class="syllabus-box">
            <h4>Your Application Status (Applied ${escapeHtml(app.appliedAt)})</h4>
            <select id="modalJobStatus" class="select-control" style="margin-top:6px;">
              ${['Applied', 'Online Assessment', 'Interviewing', 'Offer', 'Rejected'].map(st =>
                `<option value="${st}" ${app.status === st ? 'selected' : ''}>${st}</option>`
              ).join('')}
            </select>
          </div>
        ` : ''}
      `,
      footerHtml: `
        ${matchingCompany ? `<button class="btn btn-secondary" id="modalViewCompanyGuide">View ${escapeHtml(job.company)} Exam Pattern</button>` : ''}
        <button class="btn ${app ? 'btn-success' : 'btn-primary'}" id="modalApplyJobBtn">
          ${app ? '✓ Tracked (' + escapeHtml(app.status) + ')' : 'Confirm Application'}
        </button>
      `
    });

    const statusSel = document.getElementById('modalJobStatus');
    if (statusSel) {
      statusSel.addEventListener('change', () => {
        state.jobs.applications[job.id].status = statusSel.value;
        saveState();
        showToast(`Status updated to ${statusSel.value}`);
        renderCurrentView();
      });
    }

    const guideBtn = document.getElementById('modalViewCompanyGuide');
    if (guideBtn && matchingCompany) {
      guideBtn.addEventListener('click', () => {
        closeModal();
        state.companies.selectedId = matchingCompany.id;
        setView('companies');
      });
    }

    document.getElementById('modalApplyJobBtn').addEventListener('click', () => {
      if (!state.jobs.applications[job.id]) {
        applyToJob(job.id);
        openJobModal(job.id);
      } else {
        closeModal();
      }
    });
  }

  /* ---------------- Preparation Hub View ---------------- */
  let quizTimerInterval = null;
  let quizSecondsRemaining = 600;
  let quizTimerRunning = false;

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function stopQuizTimer() {
    if (quizTimerInterval) {
      clearInterval(quizTimerInterval);
      quizTimerInterval = null;
    }
    quizTimerRunning = false;
  }

  function renderPrep() {
    const el = document.getElementById('view-prep');
    const prepData = DATA.prep || {};
    const catKey = prepData[state.prep.category] ? state.prep.category : 'aptitude';
    const cat = prepData[catKey];

    if (!state.prep.quizState[catKey]) {
      state.prep.quizState[catKey] = { index: 0, answers: {}, finished: false };
    }
    const qState = state.prep.quizState[catKey];
    const quizzes = cat.quizzes || [];
    const currentQ = quizzes[qState.index] || quizzes[0];
    const selectedOpt = currentQ ? qState.answers[currentQ.id] : undefined;
    const score = quizzes.reduce((sum, q) => sum + (qState.answers[q.id] === q.answerIndex ? 1 : 0), 0);
    const attemptedCount = quizzes.filter(q => qState.answers[q.id] !== undefined).length;

    el.innerHTML = `
      <div class="tabs-bar">
        ${Object.entries(prepData).map(([key, item]) => `
          <button class="tab-btn ${key === catKey ? 'active' : ''}" data-prep-tab="${key}">
            ${escapeHtml(item.label)}
          </button>
        `).join('')}
      </div>

      <div class="card" style="margin-bottom:18px; padding:16px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <div>
            <h2 style="font-size:18px;">${escapeHtml(cat.label)} — Notes &amp; Practice</h2>
            <p style="color:var(--text-muted); font-size:13px; margin-top:2px;">${escapeHtml(cat.description)}</p>
          </div>
          <div class="tag-row">
            <span class="badge badge-primary">${cat.notes.filter(n => state.prep.readNotes.includes(n.id)).length}/${cat.notes.length} Notes Read</span>
            <span class="badge badge-success">Quiz Score: ${score}/${quizzes.length}</span>
          </div>
        </div>
      </div>

      <div class="prep-layout">
        <div>
          <div class="section-header">
            <h3 class="section-title">Structured Study Notes</h3>
          </div>
          ${cat.notes.map(note => {
            const isRead = state.prep.readNotes.includes(note.id);
            return `
              <article class="card note-card">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
                  <div>
                    <div class="tag-row" style="margin-bottom:6px;">
                      <span class="badge badge-accent">${escapeHtml(note.level)}</span>
                      <span class="badge badge-neutral">${escapeHtml(note.readTime)}</span>
                    </div>
                    <h4 style="font-size:16px;">${escapeHtml(note.title)}</h4>
                  </div>
                  <button class="btn btn-sm ${isRead ? 'btn-success' : 'btn-secondary'} toggle-note-btn" data-note-id="${note.id}">
                    ${isRead ? '✓ Read' : 'Mark Read'}
                  </button>
                </div>
                <p class="note-body">${escapeHtml(note.summary)}</p>
                <ul class="note-points">
                  ${note.points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
                ${note.snippet ? `<pre class="code-block">${escapeHtml(note.snippet)}</pre>` : ''}
              </article>
            `;
          }).join('')}
        </div>

        <div class="card quiz-card">
          <div class="section-header">
            <div>
              <span class="badge badge-primary" style="margin-bottom:6px;">Interactive Practice</span>
              <h3 class="section-title">${escapeHtml(cat.label)} Quiz</h3>
            </div>
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              <span class="badge ${quizSecondsRemaining < 60 ? 'badge-danger' : 'badge-neutral'}" id="quizTimerDisplay" style="font-family:var(--font-mono);">${formatTimer(quizSecondsRemaining)}</span>
              <button class="btn btn-secondary btn-sm" id="toggleTimerBtn">${quizTimerRunning ? 'Pause' : 'Start Timer'}</button>
              <button class="btn btn-secondary btn-sm" id="resetQuizBtn">Reset</button>
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:12.5px; color:var(--text-muted); margin-bottom:6px;">
              <span>Question ${qState.index + 1} of ${quizzes.length} • Topic: ${escapeHtml(currentQ.topic)}</span>
              <span>Attempted: ${attemptedCount}/${quizzes.length}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${Math.round(((qState.index + 1) / quizzes.length) * 100)}%"></div>
            </div>
          </div>

          <p style="font-weight:600; font-size:14.5px; margin-bottom:14px;">${escapeHtml(currentQ.question)}</p>

          <div>
            ${currentQ.options.map((opt, idx) => {
              let cls = 'quiz-option';
              const hasAnswered = selectedOpt !== undefined;
              if (hasAnswered) {
                if (idx === currentQ.answerIndex) cls += ' correct';
                else if (idx === selectedOpt) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-opt-idx="${idx}" ${hasAnswered ? 'disabled' : ''}>
                  <strong style="min-width:20px;">${String.fromCharCode(65 + idx)}.</strong>
                  <span>${escapeHtml(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${selectedOpt !== undefined ? `
            <div class="quiz-explanation">
              <strong>${selectedOpt === currentQ.answerIndex ? 'Correct!' : 'Incorrect.'}</strong>
              <p style="margin-top:4px; color:var(--text-muted);">${escapeHtml(currentQ.explanation)}</p>
            </div>
          ` : ''}

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; gap:8px;">
            <button class="btn btn-secondary btn-sm" id="prevQBtn" ${qState.index === 0 ? 'disabled' : ''}>← Previous</button>
            <div class="tag-row">
              ${quizzes.map((q, idx) => {
                const ans = qState.answers[q.id];
                let bg = 'var(--surface-2)';
                let col = 'var(--text-muted)';
                if (ans !== undefined) {
                  bg = ans === q.answerIndex ? 'var(--success-soft)' : 'var(--danger-soft)';
                  col = ans === q.answerIndex ? 'var(--success)' : 'var(--danger)';
                }
                return `<button class="btn btn-sm q-dot-btn" data-q-idx="${idx}" style="padding:4px 8px; background:${bg}; color:${col}; border:${idx === qState.index ? '1px solid var(--primary)' : '1px solid var(--border)'};">${idx + 1}</button>`;
              }).join('')}
            </div>
            <button class="btn btn-primary btn-sm" id="nextQBtn" ${qState.index === quizzes.length - 1 ? 'disabled' : ''}>Next →</button>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-prep-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.prep.category = btn.dataset.prepTab;
        saveState();
        renderPrep();
      });
    });

    el.querySelectorAll('.toggle-note-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.noteId;
        const idx = state.prep.readNotes.indexOf(id);
        if (idx >= 0) state.prep.readNotes.splice(idx, 1);
        else state.prep.readNotes.push(id);
        saveState();
        renderPrep();
        updateSidebarStats();
      });
    });

    el.querySelectorAll('[data-opt-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        qState.answers[currentQ.id] = Number(btn.dataset.optIdx);
        saveState();
        renderPrep();
        updateSidebarStats();
      });
    });

    el.querySelectorAll('.q-dot-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        qState.index = Number(btn.dataset.qIdx);
        saveState();
        renderPrep();
      });
    });

    document.getElementById('prevQBtn').addEventListener('click', () => {
      if (qState.index > 0) {
        qState.index -= 1;
        saveState();
        renderPrep();
      }
    });

    document.getElementById('nextQBtn').addEventListener('click', () => {
      if (qState.index < quizzes.length - 1) {
        qState.index += 1;
        saveState();
        renderPrep();
      }
    });

    document.getElementById('toggleTimerBtn').addEventListener('click', () => {
      if (quizTimerRunning) {
        stopQuizTimer();
      } else {
        quizTimerRunning = true;
        quizTimerInterval = setInterval(() => {
          if (quizSecondsRemaining > 0) {
            quizSecondsRemaining -= 1;
            const disp = document.getElementById('quizTimerDisplay');
            if (disp) disp.textContent = formatTimer(quizSecondsRemaining);
          } else {
            stopQuizTimer();
            showToast('Practice timer finished!');
            renderPrep();
          }
        }, 1000);
      }
      const btn = document.getElementById('toggleTimerBtn');
      if (btn) btn.textContent = quizTimerRunning ? 'Pause' : 'Start Timer';
    });

    document.getElementById('resetQuizBtn').addEventListener('click', () => {
      stopQuizTimer();
      quizSecondsRemaining = 600;
      state.prep.quizState[catKey] = { index: 0, answers: {}, finished: false };
      saveState();
      showToast(`${cat.label} quiz reset`);
      renderPrep();
      updateSidebarStats();
    });
  }

  /* ---------------- Companies Hiring Process View ---------------- */
  function renderCompanies() {
    const el = document.getElementById('view-companies');
    const companies = DATA.companies || [];
    const { search, difficulty, selectedId } = state.companies;
    const q = search.trim().toLowerCase();

    const filtered = companies.filter(c => {
      if (difficulty !== 'All' && !c.difficulty.toLowerCase().includes(difficulty.toLowerCase())) return false;
      if (q) {
        const hay = `${c.name} ${c.category} ${c.roles}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const selected = filtered.find(c => c.id === selectedId) || filtered[0] || companies[0];

    el.innerHTML = `
      <div class="filter-bar">
        <input id="compSearchInput" class="input-control" type="search" placeholder="Search company (e.g. TCS, Amazon, Accenture, Google)..." value="${escapeHtml(search)}" />
        <select id="compDiffFilter" class="select-control">
          <option value="All" ${difficulty === 'All' ? 'selected' : ''}>All Difficulty Levels</option>
          <option value="Easy" ${difficulty === 'Easy' ? 'selected' : ''}>Easy – Moderate</option>
          <option value="Moderate" ${difficulty === 'Moderate' ? 'selected' : ''}>Moderate</option>
          <option value="Hard" ${difficulty === 'Hard' ? 'selected' : ''}>Hard</option>
        </select>
        <button class="btn btn-secondary btn-sm" id="toggleMatrixBtn">
          ${state.companies.showMatrix ? 'Hide Comparison Matrix' : 'Compare All Companies'}
        </button>
      </div>

      ${state.companies.showMatrix ? `
        <div class="card" style="margin-bottom:18px; padding:16px 20px;">
          <div class="section-header">
            <h3 class="section-title">Quick Comparison Matrix (${companies.length} Companies)</h3>
            <span class="badge badge-primary">Click any row to inspect</span>
          </div>
          <div style="overflow-x:auto;">
            <table class="pattern-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Roles &amp; Package</th>
                  <th>Academic Cutoff</th>
                  <th>Total Rounds</th>
                  <th>Difficulty</th>
                </tr>
              </thead>
              <tbody>
                ${companies.map(c => `
                  <tr class="matrix-row" data-comp-id="${c.id}" style="cursor:pointer;">
                    <td><strong>${escapeHtml(c.name.split('(')[0].trim())}</strong></td>
                    <td>${escapeHtml(c.roles)}</td>
                    <td style="color:var(--text-muted); font-size:12.5px;">${escapeHtml(c.eligibility.academics)}</td>
                    <td>${c.pattern.length} stages</td>
                    <td><span class="badge ${c.difficulty.includes('Hard') ? 'badge-warning' : 'badge-success'}">${escapeHtml(c.difficulty)}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}

      ${filtered.length === 0 ? `
        <div class="empty-state">No companies match your filter.</div>
      ` : `
        <div class="tag-row" style="margin-bottom:18px;">
          ${filtered.map(c => `
            <button class="btn btn-sm ${selected && selected.id === c.id ? 'btn-primary' : 'btn-secondary'} comp-pick-btn" data-comp-id="${c.id}">
              <strong>${escapeHtml(c.short)}</strong> ${escapeHtml(c.name.split('(')[0].trim())}
            </button>
          `).join('')}
        </div>

        ${selected ? `
          <div class="card company-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; flex-wrap:wrap; border-bottom:1px solid var(--border); padding-bottom:16px;">
              <div class="job-title-row">
                <div class="company-logo-box" style="width:52px; height:52px; font-size:17px;">${escapeHtml(selected.short)}</div>
                <div>
                  <h2 style="font-size:21px;">${escapeHtml(selected.name)}</h2>
                  <p style="color:var(--text-muted); margin-top:3px;">${escapeHtml(selected.roles)}</p>
                </div>
              </div>
              <div class="tag-row">
                <span class="badge badge-primary">${escapeHtml(selected.category)}</span>
                <span class="badge ${selected.difficulty.includes('Hard') ? 'badge-warning' : 'badge-success'}">Difficulty: ${escapeHtml(selected.difficulty)}</span>
              </div>
            </div>

            <div>
              <h3 class="section-title" style="margin-bottom:10px;">1. Eligibility Criteria</h3>
              <div class="grid-3">
                <div class="syllabus-box">
                  <h4>Academic Cutoff</h4>
                  <p style="color:var(--text-muted); font-size:12.8px;">${escapeHtml(selected.eligibility.academics)}</p>
                </div>
                <div class="syllabus-box">
                  <h4>Backlogs &amp; Gap Policy</h4>
                  <p style="color:var(--text-muted); font-size:12.8px;"><strong>Backlogs:</strong> ${escapeHtml(selected.eligibility.backlogs)}<br><strong>Gap:</strong> ${escapeHtml(selected.eligibility.gap)}</p>
                </div>
                <div class="syllabus-box">
                  <h4>Eligible Branches &amp; Batch</h4>
                  <p style="color:var(--text-muted); font-size:12.8px;">${escapeHtml(selected.eligibility.branches)} (${escapeHtml(selected.eligibility.age)})</p>
                </div>
              </div>
            </div>

            <div>
              <h3 class="section-title" style="margin-bottom:10px;">2. Round-by-Round Exam Pattern</h3>
              <div style="overflow-x:auto; border:1px solid var(--border); border-radius:var(--radius-sm);">
                <table class="pattern-table">
                  <thead>
                    <tr>
                      <th>Round / Section</th>
                      <th>Questions</th>
                      <th>Duration</th>
                      <th>Key Details &amp; Marking</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${selected.pattern.map(row => `
                      <tr>
                        <td><strong>${escapeHtml(row.round)}</strong></td>
                        <td><span class="badge badge-neutral">${escapeHtml(row.questions)}</span></td>
                        <td>${escapeHtml(row.duration)}</td>
                        <td style="color:var(--text-muted);">${escapeHtml(row.notes)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 class="section-title" style="margin-bottom:10px;">3. Detailed Syllabus Breakdown</h3>
              <div class="syllabus-grid">
                ${Object.entries(selected.syllabus).map(([secName, items]) => `
                  <div class="syllabus-box">
                    <h4>${escapeHtml(secName)}</h4>
                    <ul>${items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="quiz-explanation" style="margin-top:0;">
              <strong>Past Trends &amp; Preparation Strategy</strong>
              <ul class="note-points" style="margin-top:6px; color:var(--text-muted);">
                ${selected.tips.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>

            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button class="btn btn-primary btn-sm" id="compFilterDsaBtn">Practice ${escapeHtml(selected.name.split('(')[0].trim())} DSA Problems</button>
              <button class="btn btn-secondary btn-sm" id="compViewJobsBtn">Check Matching Jobs</button>
            </div>
          </div>
        ` : ''}
      `}
    `;

    const cSearch = document.getElementById('compSearchInput');
    cSearch.addEventListener('input', e => {
      state.companies.search = e.target.value;
      saveState();
      renderCompanies();
      const restored = document.getElementById('compSearchInput');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });

    document.getElementById('compDiffFilter').addEventListener('change', e => {
      state.companies.difficulty = e.target.value;
      saveState();
      renderCompanies();
    });

    el.querySelectorAll('.comp-pick-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.companies.selectedId = btn.dataset.compId;
        saveState();
        renderCompanies();
      });
    });

    document.getElementById('toggleMatrixBtn').addEventListener('click', () => {
      state.companies.showMatrix = !state.companies.showMatrix;
      saveState();
      renderCompanies();
    });

    el.querySelectorAll('.matrix-row').forEach(row => {
      row.addEventListener('click', () => {
        state.companies.selectedId = row.dataset.compId;
        saveState();
        renderCompanies();
      });
    });

    const dsaBtn = document.getElementById('compFilterDsaBtn');
    if (dsaBtn && selected) {
      dsaBtn.addEventListener('click', () => {
        const compKeyword = selected.name.split('(')[0].trim().split(' ')[0];
        state.dsa.company = 'All';
        state.dsa.search = compKeyword;
        state.dsa.openTopics = (DATA.dsaTopics || []).map(t => t.id);
        setView('dsa');
      });
    }

    const jobsBtn = document.getElementById('compViewJobsBtn');
    if (jobsBtn && selected) {
      jobsBtn.addEventListener('click', () => {
        state.jobs.search = selected.name.split('(')[0].trim().split(' ')[0];
        state.jobs.tab = 'all';
        setView('jobs');
      });
    }
  }

  /* ---------------- Dedicated DSA Topic-Wise Sheet View ---------------- */
  function renderDsa() {
    const el = document.getElementById('view-dsa');
    const topics = DATA.dsaTopics || [];
    const allProbs = getAllDsaProblems();
    const { search, difficulty, status, company, openTopics, solvedIds, starredIds, notes } = state.dsa;
    const q = search.trim().toLowerCase();

    const uniqueCompanies = Array.from(new Set(allProbs.flatMap(p => p.companies))).sort();

    const diffCount = { Easy: [0, 0], Medium: [0, 0], Hard: [0, 0] };
    allProbs.forEach(p => {
      diffCount[p.difficulty][1] += 1;
      if (solvedIds.includes(p.id)) diffCount[p.difficulty][0] += 1;
    });

    const totalSolved = solvedIds.length;
    const totalCount = allProbs.length;
    const totalPct = totalCount ? Math.round((totalSolved / totalCount) * 100) : 0;

    function matchesFilter(p) {
      if (difficulty !== 'All' && p.difficulty !== difficulty) return false;
      if (status === 'Solved' && !solvedIds.includes(p.id)) return false;
      if (status === 'Unsolved' && solvedIds.includes(p.id)) return false;
      if (status === 'Starred' && !starredIds.includes(p.id)) return false;
      if (company !== 'All' && !p.companies.includes(company)) return false;
      if (q) {
        const hay = `${p.title} ${p.pattern} ${p.topicTitle} ${p.companies.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }

    el.innerHTML = `
      <div class="grid-4" style="margin-bottom:18px;">
        <div class="card stat-card">
          <span class="stat-label">Overall Sheet Progress</span>
          <span class="stat-value">${totalSolved} / ${totalCount}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${totalPct}%"></div></div>
          <span class="stat-sub">${totalPct}% complete</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Easy</span>
          <span class="stat-value" style="color:var(--success);">${diffCount.Easy[0]} / ${diffCount.Easy[1]}</span>
          <div class="progress-track"><div class="progress-fill success" style="width:${diffCount.Easy[1] ? Math.round(diffCount.Easy[0] / diffCount.Easy[1] * 100) : 0}%"></div></div>
          <span class="stat-sub">Warmup &amp; OA basics</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Medium</span>
          <span class="stat-value" style="color:var(--warning);">${diffCount.Medium[0]} / ${diffCount.Medium[1]}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${diffCount.Medium[1] ? Math.round(diffCount.Medium[0] / diffCount.Medium[1] * 100) : 0}%"></div></div>
          <span class="stat-sub">Core interview weightage</span>
        </div>
        <div class="card stat-card">
          <span class="stat-label">Hard</span>
          <span class="stat-value" style="color:var(--danger);">${diffCount.Hard[0]} / ${diffCount.Hard[1]}</span>
          <div class="progress-track"><div class="progress-fill" style="width:${diffCount.Hard[1] ? Math.round(diffCount.Hard[0] / diffCount.Hard[1] * 100) : 0}%"></div></div>
          <span class="stat-sub">${starredIds.length} starred for revision</span>
        </div>
      </div>

      <div class="filter-bar">
        <input id="dsaSearchInput" class="input-control" type="search" placeholder="Search problem, pattern, or company (e.g. Sliding Window, Amazon)..." value="${escapeHtml(search)}" />
        <select id="dsaDiffFilter" class="select-control">
          <option value="All" ${difficulty === 'All' ? 'selected' : ''}>All Difficulty</option>
          <option value="Easy" ${difficulty === 'Easy' ? 'selected' : ''}>Easy</option>
          <option value="Medium" ${difficulty === 'Medium' ? 'selected' : ''}>Medium</option>
          <option value="Hard" ${difficulty === 'Hard' ? 'selected' : ''}>Hard</option>
        </select>
        <select id="dsaStatusFilter" class="select-control">
          <option value="All" ${status === 'All' ? 'selected' : ''}>All Status</option>
          <option value="Unsolved" ${status === 'Unsolved' ? 'selected' : ''}>Unsolved</option>
          <option value="Solved" ${status === 'Solved' ? 'selected' : ''}>Solved</option>
          <option value="Starred" ${status === 'Starred' ? 'selected' : ''}>Revision Starred</option>
        </select>
        <select id="dsaCompanyFilter" class="select-control">
          <option value="All" ${company === 'All' ? 'selected' : ''}>All Companies</option>
          ${uniqueCompanies.map(c => `<option value="${escapeHtml(c)}" ${company === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
        </select>
        <button class="btn btn-primary btn-sm" id="dsaRandomUnsolvedBtn">Random Unsolved</button>
        <button class="btn btn-secondary btn-sm" id="dsaExpandAllBtn">Expand All</button>
        <button class="btn btn-secondary btn-sm" id="dsaCollapseAllBtn">Collapse All</button>
      </div>

      ${topics.map((topic, tIdx) => {
        const visibleProblems = topic.problems.filter(p => matchesFilter({ ...p, topicTitle: topic.title }));
        if (visibleProblems.length === 0) return '';
        const topicSolved = topic.problems.filter(p => solvedIds.includes(p.id)).length;
        const topicPct = Math.round((topicSolved / topic.problems.length) * 100);
        const isOpen = openTopics.includes(topic.id) || q.length > 0 || difficulty !== 'All' || status !== 'All' || company !== 'All';

        return `
          <div class="card dsa-topic-card ${isOpen ? 'open' : ''}" data-topic-id="${topic.id}">
            <button class="dsa-topic-header" data-toggle-topic="${topic.id}">
              <div class="dsa-topic-left">
                <svg class="dsa-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                <div>
                  <h3 style="font-size:15.5px;">${tIdx + 1}. ${escapeHtml(topic.title)}</h3>
                  <p style="font-size:12.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml(topic.description)}</p>
                </div>
              </div>
              <div class="dsa-topic-progress">
                <div style="flex:1;">
                  <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
                    <span>${topicSolved}/${topic.problems.length}</span>
                    <strong>${topicPct}%</strong>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${topicPct === 100 ? 'success' : ''}" style="width:${topicPct}%"></div></div>
                </div>
              </div>
            </button>

            <div class="dsa-table-wrap">
              <table class="dsa-table">
                <thead>
                  <tr>
                    <th style="width:48px;">Done</th>
                    <th>Problem</th>
                    <th>Pattern</th>
                    <th>Difficulty</th>
                    <th>Asked By</th>
                    <th style="width:150px;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${visibleProblems.map(prob => {
                    const isSolved = solvedIds.includes(prob.id);
                    const isStarred = starredIds.includes(prob.id);
                    const hasNote = Boolean(notes[prob.id] && notes[prob.id].trim());
                    const diffCls = prob.difficulty === 'Easy' ? 'badge-success' : prob.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger';
                    return `
                      <tr class="${isSolved ? 'solved-row' : ''}">
                        <td>
                          <input type="checkbox" class="dsa-check" data-prob-check="${prob.id}" ${isSolved ? 'checked' : ''} aria-label="Mark ${escapeHtml(prob.title)} solved" />
                        </td>
                        <td>
                          <button class="problem-title-btn" data-open-prob="${prob.id}">${escapeHtml(prob.title)}</button>
                          ${hasNote ? '<span class="badge badge-primary" style="margin-left:6px; font-size:10.5px;">Note</span>' : ''}
                        </td>
                        <td><span class="badge badge-neutral">${escapeHtml(prob.pattern)}</span></td>
                        <td><span class="badge ${diffCls}">${escapeHtml(prob.difficulty)}</span></td>
                        <td>
                          <div class="tag-row">
                            ${prob.companies.slice(0, 3).map(c => `<span class="badge badge-neutral">${escapeHtml(c)}</span>`).join('')}
                          </div>
                        </td>
                        <td>
                          <div style="display:flex; gap:6px; align-items:center;">
                            <button class="btn btn-secondary btn-sm" data-open-prob="${prob.id}">Approach</button>
                            <button class="icon-btn ${isStarred ? 'active' : ''}" data-star-prob="${prob.id}" title="Star for revision">
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isStarred ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      }).join('') || '<div class="empty-state">No DSA problems match your filters.</div>'}
    `;

    const dSearch = document.getElementById('dsaSearchInput');
    dSearch.addEventListener('input', e => {
      state.dsa.search = e.target.value;
      saveState();
      renderDsa();
      const restored = document.getElementById('dsaSearchInput');
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });

    document.getElementById('dsaDiffFilter').addEventListener('change', e => {
      state.dsa.difficulty = e.target.value;
      saveState();
      renderDsa();
    });
    document.getElementById('dsaStatusFilter').addEventListener('change', e => {
      state.dsa.status = e.target.value;
      saveState();
      renderDsa();
    });
    document.getElementById('dsaCompanyFilter').addEventListener('change', e => {
      state.dsa.company = e.target.value;
      saveState();
      renderDsa();
    });

    document.getElementById('dsaRandomUnsolvedBtn').addEventListener('click', () => {
      const unsolved = allProbs.filter(p => !solvedIds.includes(p.id));
      const pool = unsolved.length ? unsolved : allProbs;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) openProblemModal(pick.id);
    });
    document.getElementById('dsaExpandAllBtn').addEventListener('click', () => {
      state.dsa.openTopics = topics.map(t => t.id);
      saveState();
      renderDsa();
    });
    document.getElementById('dsaCollapseAllBtn').addEventListener('click', () => {
      state.dsa.openTopics = [];
      saveState();
      renderDsa();
    });

    el.querySelectorAll('[data-toggle-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleTopic;
        const idx = state.dsa.openTopics.indexOf(id);
        if (idx >= 0) state.dsa.openTopics.splice(idx, 1);
        else state.dsa.openTopics.push(id);
        saveState();
        renderDsa();
      });
    });

    el.querySelectorAll('[data-prob-check]').forEach(chk => {
      chk.addEventListener('change', () => {
        toggleProblemSolved(chk.dataset.probCheck);
      });
    });

    el.querySelectorAll('[data-star-prob]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.starProb;
        const idx = state.dsa.starredIds.indexOf(id);
        if (idx >= 0) {
          state.dsa.starredIds.splice(idx, 1);
          showToast('Removed revision star');
        } else {
          state.dsa.starredIds.push(id);
          showToast('Starred for revision');
        }
        saveState();
        renderDsa();
      });
    });

    el.querySelectorAll('[data-open-prob]').forEach(btn => {
      btn.addEventListener('click', () => openProblemModal(btn.dataset.openProb));
    });
  }

  function toggleProblemSolved(probId) {
    const idx = state.dsa.solvedIds.indexOf(probId);
    if (idx >= 0) state.dsa.solvedIds.splice(idx, 1);
    else {
      state.dsa.solvedIds.push(probId);
      showToast('Marked problem as solved!');
    }
    saveState();
    renderCurrentView();
  }

  function openProblemModal(probId) {
    const prob = getAllDsaProblems().find(p => p.id === probId);
    if (!prob) return;
    const isSolved = state.dsa.solvedIds.includes(prob.id);
    const savedNote = state.dsa.notes[prob.id] || '';

    openModal({
      eyebrow: `${prob.topicTitle} • ${prob.pattern}`,
      title: prob.title,
      bodyHtml: `
        <div class="tag-row">
          <span class="badge ${prob.difficulty === 'Easy' ? 'badge-success' : prob.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger'}">${escapeHtml(prob.difficulty)}</span>
          <span class="badge badge-primary">${escapeHtml(prob.complexity)}</span>
          ${prob.companies.map(c => `<span class="badge badge-neutral">${escapeHtml(c)}</span>`).join('')}
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Core Intuition</h4>
          <p style="color:var(--text-muted);">${escapeHtml(prob.intuition)}</p>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Reference Pseudocode</h4>
          <pre class="code-block">${escapeHtml(prob.pseudocode)}</pre>
        </div>
        <div>
          <h4 style="margin-bottom:6px;">Your Personal Notes / Edge Cases</h4>
          <textarea id="modalProbNote" class="input-control" rows="3" style="width:100%; resize:vertical;" placeholder="Jot down tricky edge cases, mistakes, or links...">${escapeHtml(savedNote)}</textarea>
        </div>
      `,
      footerHtml: `
        <a class="btn btn-secondary" href="https://leetcode.com/problemset/?search=${encodeURIComponent(prob.title)}" target="_blank" rel="noopener noreferrer">Practice on LeetCode ↗</a>
        <button class="btn btn-secondary" id="modalSaveProbNote">Save Note</button>
        <button class="btn ${isSolved ? 'btn-success' : 'btn-primary'}" id="modalToggleSolved">
          ${isSolved ? '✓ Solved (Click to Undo)' : 'Mark as Solved'}
        </button>
      `
    });

    document.getElementById('modalSaveProbNote').addEventListener('click', () => {
      state.dsa.notes[prob.id] = document.getElementById('modalProbNote').value;
      saveState();
      showToast('Personal note saved');
      renderCurrentView();
    });

    document.getElementById('modalToggleSolved').addEventListener('click', () => {
      state.dsa.notes[prob.id] = document.getElementById('modalProbNote').value;
      toggleProblemSolved(prob.id);
      openProblemModal(prob.id);
    });
  }

  /* ---------------- Global Search & Shell Wiring ---------------- */
  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('open');
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  function init() {
    applyTheme();

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
    document.getElementById('mobileThemeBtn').addEventListener('click', toggleTheme);
    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', e => {
      if (e.target.id === 'modalOverlay') closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
    });

    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (!confirm('Reset all saved applications, DSA progress, notes, and quiz scores?')) return;
      const keepTheme = state.theme;
      state = structuredClone(defaultState);
      state.theme = keepTheme;
      saveState();
      showToast('Progress data reset');
      setView('dashboard');
    });

    const globalSearch = document.getElementById('globalSearchInput');
    globalSearch.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      const term = globalSearch.value.trim();
      if (!term) return;
      const lower = term.toLowerCase();

      const compMatch = (DATA.companies || []).find(c => c.name.toLowerCase().includes(lower));
      const dsaMatch = getAllDsaProblems().find(p => p.title.toLowerCase().includes(lower) || p.pattern.toLowerCase().includes(lower));
      const jobMatch = getAllJobs().find(j => j.role.toLowerCase().includes(lower) || j.company.toLowerCase().includes(lower) || j.tags.some(t => t.toLowerCase().includes(lower)));

      if (dsaMatch && !jobMatch) {
        state.dsa.search = term;
        state.dsa.openTopics = (DATA.dsaTopics || []).map(t => t.id);
        setView('dsa');
      } else if (compMatch && !jobMatch) {
        state.companies.selectedId = compMatch.id;
        state.companies.search = '';
        setView('companies');
      } else {
        state.jobs.search = term;
        state.jobs.tab = 'all';
        setView('jobs');
      }
    });

    setView(state.activeView || 'dashboard');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
