const BASE = 'http://localhost:8081';
let allJobs = [];
let editingId = null;

/* ── LOAD ALL JOBS — GET /jobs ── */
async function loadJobs() {
  const btn = document.getElementById('refreshBtn');
  if(btn)
  btn.classList.add('spinning');

  document.getElementById('jobsGrid').innerHTML = `
    <div class="state-box">
      <div class="state-icon">⏳</div>
      <h3>Fetching jobs...</h3>
      <p>Talking to localhost:8081</p>
    </div>`;

  try {
    const res = await fetch(`${BASE}/job`);
    if (!res.ok) throw new Error();
    allJobs = await res.json();
    updateStats(allJobs.length, allJobs.length);
    renderJobs(allJobs);
  } catch {
    document.getElementById('jobsGrid').innerHTML = `
      <div class="state-box">
        <div class="state-icon">⚠️</div>
        <h3>Cannot connect to API</h3>
        <p>Make sure Spring Boot is running on localhost:8081 and CORS is enabled on your controller.</p>
      </div>`;
    showToast('Connection failed', 'error');
  } finally {
    btn.classList.remove('spinning');
  }
}

/* ── RENDER JOB CARDS ── */
function renderJobs(jobs) {
  updateStats(allJobs.length, jobs.length);

  if (!jobs.length) {
    document.getElementById('jobsGrid').innerHTML = `
      <div class="state-box">
        <div class="state-icon">🔍</div>
        <h3>No jobs found</h3>
        <p>Try a different search term or post a new listing.</p>
      </div>`;
    return;
  }

  document.getElementById('jobsGrid').innerHTML = jobs.map((j, i) => {
    const tags = (j.texas || '').split(',').map(t => t.trim()).filter(Boolean);
    return `
      <div class="card" style="animation-delay:${i * 40}ms">
        <div class="card-top">
          <span class="card-num">#${j.jobid}</span>
        </div>
        <div class="card-role">${esc(j.jobrole || 'Untitled Role')}</div>
        <div class="card-desc">${esc(j.jobdescription || 'No description provided.')}</div>
        ${tags.length
          ? `<div class="card-tags">${tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`
          : ''}
        <hr class="card-divider"/>
        <div class="card-actions">
          <button class="btn-apply" onclick="applyJob(${j.jobid})">🚀 Apply</button>
          <button class="btn-del"  onclick="deleteJob(${j.jobid})">✕ Delete</button>
        </div>
      </div>`;
  }).join('');
}
function applyJob(id) {
  const job = allJobs.find(j => j.jobid === id);
  showToast(`Applied for ${job.jobrole} 🚀`, 'success');
}

/* ── UPDATE NAVBAR STATS ── */
function updateStats(total, shown) {
  document.getElementById('statTotal').textContent    = total;
  document.getElementById('statFiltered').textContent = shown;
  document.getElementById('filterLabel').textContent  =
    shown === total ? 'all jobs' : `${shown} of ${total} jobs`;
}

/* ── SEARCH — filters locally by jobrole ── */
function handleSearch(val) {
  const q = val.trim().toLowerCase();
  renderJobs(q
    ? allJobs.filter(j => (j.jobrole || '').toLowerCase().includes(q))
    : allJobs
  );
}

/* ── DELETE — DELETE /jobs/{id} ── */
async function deleteJob(id) {
  if (!confirm('Delete this job listing?')) return;
  try {
    const res = await fetch(`${BASE}/job/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error();
    showToast('Job deleted', 'success');
    loadJobs();
  } catch {
    showToast('Failed to delete', 'error');
  }
}

/* ── OPEN MODAL — id = undefined → add, id = number → edit ── */
function openModal(id) {
  editingId = id || null;
  document.getElementById('modalTitle').textContent = id ? 'Edit job listing' : 'Post a new job';

  const job = id ? allJobs.find(j => j.jobid === id) : null;
  document.getElementById('fRole').value  = job ? job.jobrole        || '' : '';
  document.getElementById('fDesc').value  = job ? job.jobdescription || '' : '';
  document.getElementById('fTexas').value = job ? job.texas          || '' : '';

  document.getElementById('modal').style.display = 'flex';
  setTimeout(() => document.getElementById('fRole').focus(), 60);
}

/* ── CLOSE MODAL ── */
function closeModal() {
  document.getElementById('modal').style.display = 'none';
  editingId = null;
}

/* ── CLOSE MODAL ON OVERLAY CLICK ── */
function handleOverlay(e) {
  if (e.target.id === 'modal') closeModal();
}

/* ── SAVE — POST /jobs or PUT /jobs/{id} ── */
async function saveJob() {
  const role  = document.getElementById('fRole').value.trim();
  const desc  = document.getElementById('fDesc').value.trim();
  const texas = document.getElementById('fTexas').value.trim();

  if (!role) {
    showToast('Job role is required', 'error');
    document.getElementById('fRole').focus();
    return;
  }

  try {
    const url    = editingId ? `${BASE}/job/${editingId}` : `${BASE}/job`;
    const method = editingId ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobrole: role, jobdescription: desc, texas })
    });

    if (!res.ok) throw new Error();
    showToast(editingId ? 'Job updated successfully' : 'New job posted!', 'success');
    closeModal();
    loadJobs();
  } catch {
    showToast('Failed to save job', 'error');
  }
}

/* ── TOAST NOTIFICATION ── */
function showToast(msg, type) {
  const wrap = document.getElementById('toast-wrap');
  const t    = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-dot"></span>${msg}`;
  wrap.appendChild(t);
  setTimeout(() => {
    t.style.opacity   = '0';
    t.style.transform = 'translateX(16px)';
    t.style.transition = '0.28s';
    setTimeout(() => t.remove(), 300);
  }, 2600);
}

/* ── ESCAPE HTML — prevents XSS ── */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ── KEYBOARD: Escape closes modal ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ── INIT ── */
 loadJobs();
