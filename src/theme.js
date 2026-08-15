const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');`;

export const GLOBAL_CSS = `
${FONT_IMPORT}

.fin-root {
  --bg: #EFF4FC;
  --surface: #FFFFFF;
  --surface-2: #E4EDFA;
  --ink: #101828;
  --ink-soft: #55627B;
  --border: #D7E3F6;
  --green: #157A52;
  --green-bg: #E6F4EE;
  --red: #C4392F;
  --red-bg: #FBEAE8;
  --blue: #2563EB;
  --blue-bg: #E8F0FC;
  --yellow: #9C6B0B;
  --yellow-bg: #FBF1DD;
  --accent: #1D4ED8;
  --accent-dark: #1E40AF;
  --accent-soft: #DCE8FE;
  --radius: 14px;
  --shadow: 0 1px 2px rgba(16,24,64,0.05), 0 4px 16px rgba(16,24,64,0.06);
  font-family: 'Inter', sans-serif;
  color: var(--ink);
  background: var(--bg);
  min-height: 100%;
  transition: background 0.2s ease, color 0.2s ease;
}
.fin-root[data-theme="dark"] {
  --bg: #0B1220;
  --surface: #121B2E;
  --surface-2: #182640;
  --ink: #EAF0FB;
  --ink-soft: #93A5C4;
  --border: #223252;
  --green: #3FCB94;
  --green-bg: rgba(63,203,148,0.12);
  --red: #F0776B;
  --red-bg: rgba(240,119,107,0.12);
  --blue: #6FA6E8;
  --blue-bg: rgba(111,166,232,0.14);
  --yellow: #E3B04B;
  --yellow-bg: rgba(227,176,75,0.12);
  --accent: #5B8DEF;
  --accent-dark: #3B66C9;
  --accent-soft: rgba(91,141,239,0.16);
  --shadow: 0 1px 2px rgba(0,0,0,0.25), 0 8px 24px rgba(0,0,0,0.35);
}
.fin-root * { box-sizing: border-box; }
.fin-serif { font-family: 'Fraunces', serif; }
.fin-mono { font-family: 'IBM Plex Mono', monospace; font-variant-numeric: tabular-nums; }

.fin-shell { display: flex; min-height: 100vh; }
.fin-sidebar {
  width: 248px; flex-shrink: 0; background: var(--surface);
  border-right: 1px solid var(--border); padding: 24px 14px;
  display: flex; flex-direction: column; gap: 4px;
}
.fin-sidebar-header { display:flex; align-items:center; gap:10px; padding: 4px 10px 22px 10px; }
.fin-logo-mark {
  width: 34px; height: 34px; border-radius: 9px;
  background: linear-gradient(135deg, var(--accent), var(--accent-dark));
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
}
.fin-nav-item {
  display:flex; align-items:center; gap:11px; padding: 10px 12px; border-radius: 10px;
  cursor:pointer; color: var(--ink-soft); font-size: 13.5px; font-weight: 500;
  border: none; background: transparent; width:100%; text-align:left; transition: all .12s ease;
}
.fin-nav-item:hover { background: var(--surface-2); color: var(--ink); }
.fin-nav-item.active { background: var(--accent); color: #fff; }
.fin-nav-group-label { font-size: 10.5px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--ink-soft); opacity:0.6; padding: 16px 12px 6px; font-weight:600; }
.fin-sidebar-footer { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border); }
.fin-user-chip { display:flex; align-items:center; gap:10px; padding: 8px 10px; border-radius: 10px; }
.fin-user-avatar {
  width: 30px; height: 30px; border-radius: 999px; background: var(--accent-soft); color: var(--accent-dark);
  display:flex; align-items:center; justify-content:center; font-weight:700; font-size: 12.5px; flex-shrink: 0;
}

.fin-main { flex: 1; min-width: 0; }
.fin-topbar {
  display:flex; align-items:center; justify-content:space-between; padding: 18px 32px;
  border-bottom: 1px solid var(--border); background: var(--surface);
  position: sticky; top:0; z-index: 5;
}
.fin-content { padding: 28px 32px 60px; max-width: 1200px; }

.fin-card {
  background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); padding: 20px;
}
.fin-card-tight { padding: 16px; }

.fin-h1 { font-family:'Fraunces', serif; font-size: 26px; font-weight: 600; letter-spacing: -0.01em; margin: 0; }
.fin-h2 { font-family:'Fraunces', serif; font-size: 19px; font-weight: 600; margin: 0 0 2px; }
.fin-label { font-size: 12px; color: var(--ink-soft); font-weight: 500; }
.fin-sub { font-size: 13px; color: var(--ink-soft); }

.fin-btn {
  display:inline-flex; align-items:center; gap:7px; padding: 9px 15px; border-radius: 9px;
  font-size: 13px; font-weight: 600; cursor:pointer; border: 1px solid transparent;
  transition: all .12s ease; white-space: nowrap; font-family: inherit;
}
.fin-btn-primary { background: var(--accent); color: #fff; }
.fin-btn-primary:hover { background: var(--accent-dark); }
.fin-btn-primary:disabled { opacity: 0.55; cursor: default; }
.fin-btn-ghost { background: transparent; color: var(--ink); border-color: var(--border); }
.fin-btn-ghost:hover { background: var(--surface-2); }
.fin-btn-danger { background: transparent; color: var(--red); }
.fin-btn-danger:hover { background: var(--red-bg); }
.fin-btn-icon { padding: 7px; border-radius: 8px; }

.fin-input, .fin-select {
  width: 100%; padding: 9px 11px; border-radius: 9px; border: 1px solid var(--border);
  background: var(--surface); color: var(--ink); font-size: 13.5px; font-family: inherit;
  outline: none; transition: border-color .12s ease;
}
.fin-input:focus, .fin-select:focus { border-color: var(--accent); }
.fin-field { display:flex; flex-direction:column; gap: 6px; }

.fin-badge {
  display:inline-flex; align-items:center; gap:5px; padding: 3px 9px; border-radius: 999px;
  font-size: 11.5px; font-weight: 600;
}
.fin-progress-track { height: 7px; border-radius: 999px; background: var(--surface-2); overflow:hidden; }
.fin-progress-fill { height: 100%; border-radius: 999px; transition: width .3s ease; }

.fin-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.fin-table th { text-align:left; font-size: 11px; text-transform:uppercase; letter-spacing:0.05em; color: var(--ink-soft); font-weight:600; padding: 8px 10px; border-bottom: 1px solid var(--border); }
.fin-table td { padding: 11px 10px; border-bottom: 1px solid var(--border); }
.fin-table tr:last-child td { border-bottom: none; }
.fin-table tr:hover td { background: var(--surface-2); }

.fin-grid { display:grid; gap: 16px; }
.fin-grid-4 { grid-template-columns: repeat(4, 1fr); }
.fin-grid-2 { grid-template-columns: repeat(2, 1fr); }
.fin-grid-3 { grid-template-columns: repeat(3, 1fr); }

.fin-modal-overlay { position: fixed; inset:0; background: rgba(10,16,32,0.5); display:flex; align-items:center; justify-content:center; z-index: 50; padding: 20px; }
.fin-modal { background: var(--surface); border-radius: 16px; padding: 24px; width: 100%; max-width: 440px; box-shadow: 0 20px 60px rgba(0,0,0,0.3); max-height: 88vh; overflow-y:auto; }

.fin-pill-toggle { display:flex; background: var(--surface-2); border-radius: 10px; padding: 3px; gap: 3px; }
.fin-pill-toggle button { flex:1; padding: 7px 10px; border-radius: 7px; border:none; background:transparent; font-size:12.5px; font-weight:600; color: var(--ink-soft); cursor:pointer; font-family: inherit; }
.fin-pill-toggle button.active { background: var(--surface); color: var(--accent-dark); box-shadow: var(--shadow); }

.fin-accordion-item { border-bottom: 1px solid var(--border); }
.fin-accordion-header { display:flex; align-items:center; justify-content:space-between; padding: 14px 4px; cursor:pointer; }

.fin-sidebar-overlay { position: fixed; inset: 0; background: rgba(10,16,32,0.45); z-index: 39; }

/* ---- Kimlik doğrulama ekranı ---- */
.fin-auth-wrap { min-height: 100vh; display:flex; align-items:center; justify-content:center; padding: 24px; background: radial-gradient(circle at 20% 20%, var(--accent-soft), transparent 45%), var(--bg); }
.fin-auth-card { width: 100%; max-width: 400px; background: var(--surface); border: 1px solid var(--border); border-radius: 18px; box-shadow: var(--shadow); padding: 32px 28px; }
.fin-auth-logo { display:flex; align-items:center; gap:10px; margin-bottom: 22px; }
.fin-error-box { background: var(--red-bg); color: var(--red); font-size: 12.5px; padding: 9px 12px; border-radius: 9px; }
.fin-success-box { background: var(--green-bg); color: var(--green); font-size: 12.5px; padding: 9px 12px; border-radius: 9px; }

@media (max-width: 900px) {
  .fin-grid-4 { grid-template-columns: repeat(2, 1fr); }
  .fin-grid-3, .fin-grid-2 { grid-template-columns: 1fr; }
  .fin-sidebar { position: fixed; z-index: 40; left:0; top:0; bottom:0; transform: translateX(-100%); transition: transform .2s ease; }
  .fin-sidebar.open { transform: translateX(0); }
  .fin-content { padding: 20px 16px 48px; }
  .fin-topbar { padding: 14px 16px; }
  .fin-menu-btn { display: inline-flex !important; }
}
`;