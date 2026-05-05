// ─── Sidebar toggle ───
const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');
const toggleBtn = document.querySelector('.toggle-btn');

if (toggleBtn && sidebar) {
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('sidebar-collapsed');
  });
}

// ─── Active nav item ───
const navItems = document.querySelectorAll('.nav-item[href]');
navItems.forEach(item => {
  if (item.getAttribute('href') === window.location.pathname.split('/').pop()) {
    item.classList.add('active');
  }
});

// ─── Toast system ───
window.Toast = {
  container: null,
  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      document.body.appendChild(this.container);
    }
  },
  show(title, msg = '', type = 'info', duration = 3500) {
    this.init();
    const icons = {
      success: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
      error: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
      warning: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>`,
      info: `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };
    const colors = { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#2563eb' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon" style="color:${colors[type]}">${icons[type] || icons.info}</span>
      <div class="toast-body">
        <div class="toast-title">${title}</div>
        ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>`;
    this.container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  }
};

// ─── Modal system ───
window.Modal = {
  open(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
  },
  close(id) {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
  },
  closeAll() {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }
};
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) Modal.closeAll();
  if (e.target.dataset.modal) Modal.open(e.target.dataset.modal);
  if (e.target.dataset.close) Modal.close(e.target.closest('.modal-overlay').id);
});

// ─── Role-based UI ───
const roleSelect = document.getElementById('roleSelect');
function applyRole(role) {
  const adminOnly = document.querySelectorAll('[data-role="admin"]');
  const doctorOnly = document.querySelectorAll('[data-role="doctor"]');
  const receptionistOnly = document.querySelectorAll('[data-role="receptionist"]');
  adminOnly.forEach(el => el.classList.toggle('hidden', role !== 'admin'));
  doctorOnly.forEach(el => el.classList.toggle('hidden', role !== 'doctor'));
  receptionistOnly.forEach(el => el.classList.toggle('hidden', role !== 'receptionist'));
}
if (roleSelect) {
  roleSelect.addEventListener('change', e => {
    applyRole(e.target.value);
    Toast.show('Role changed', `Switched to ${e.target.value} view`, 'info');
  });
  applyRole(roleSelect.value);
}

// ─── Tab system ───
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const group = this.closest('.tabs');
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const target = this.dataset.tab;
    if (target) {
      const panel = document.querySelector(target);
      if (panel) {
        const allPanels = panel.closest('.tab-panels');
        if (allPanels) allPanels.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
        panel.classList.remove('hidden');
      }
    }
  });
});

// ─── Dummy notification badge ───
setTimeout(() => {
  const dot = document.querySelector('.badge-dot');
  if (dot) dot.style.display = 'block';
}, 1000);
