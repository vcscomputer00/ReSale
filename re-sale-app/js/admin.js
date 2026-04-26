/* ============================================================
   Re.Sale – Admin shell helpers
   ============================================================ */

function renderAdminShell(activeKey, topTitle, topSub, topActions) {
  const sidebar = `
  <aside class="adm-sidebar">
    <div class="adm-logo">Re<span>.</span>Sale<small>Staff Portal</small></div>
    <nav class="adm-nav">
      <div class="adm-nav-section">Operations</div>
      <a href="admin.html" class="${activeKey==='dashboard'?'active':''}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/></svg>
        Dashboard
      </a>
      <a href="admin-properties.html" class="${activeKey==='properties'?'active':''}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Properties
      </a>
      <a href="admin-add-property.html" class="${activeKey==='add'?'active':''}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Add Property
      </a>
      <a href="admin-leads.html" class="${activeKey==='leads'?'active':''}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
        Leads & Visits
      </a>

      <div class="adm-nav-section">Team</div>
      <a href="admin.html#executives" class="${activeKey==='execs'?'active':''}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 11h-6M19 8v6"/></svg>
        Executives
      </a>

      <div class="adm-nav-section">Site</div>
      <a href="index.html">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        View Customer Site
      </a>
    </nav>
    <div class="adm-user">
      <div class="avatar">VJ</div>
      <div>
        <div class="nm">Vikas J.</div>
        <div class="rl">Operations Head</div>
      </div>
    </div>
  </aside>`;

  const topbar = `
  <div class="adm-topbar">
    <div>
      ${topSub ? `<div><small style="font-family:var(--font-body);font-size:0.72rem;color:var(--text-muted);letter-spacing:0.08em;text-transform:uppercase;font-weight:500;">${topSub}</small></div>` : ''}
      <div class="adm-title">${topTitle}</div>
    </div>
    <div class="adm-topbar-actions">${topActions || ''}</div>
  </div>`;

  return { sidebar, topbar };
}

function mountAdmin(activeKey, topTitle, topSub, topActions) {
  const { sidebar, topbar } = renderAdminShell(activeKey, topTitle, topSub, topActions);
  document.getElementById('adm-sidebar').innerHTML = sidebar;
  document.getElementById('adm-topbar').innerHTML = topbar;
}
