import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ArrowUpRightFromSquare,
  Bell,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Cloud,
  Gauge,
  Globe2,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { request } from './api.js';

const initialToken = localStorage.getItem('cloudpulse-token');
const initialUser = (() => {
  try {
    return JSON.parse(localStorage.getItem('cloudpulse-user') || 'null');
  } catch {
    return null;
  }
})();
const formatDate = (date) =>
  date
    ? new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(date))
    : 'Never checked';

function Logo({ small = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`logo-mark ${small ? 'h-8 w-8' : ''}`}><Activity size={17} strokeWidth={2.5} /></span>
      <span className="text-[17px] font-semibold tracking-[-0.04em] text-white">cloud<span className="text-mint">pulse</span></span>
    </div>
  );
}

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token, user } = await request(`/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        body: JSON.stringify(form),
      });
      onAuth(token, user);
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-page min-h-screen">
      <div className="auth-glow" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-7 lg:px-10">
        <header className="flex items-center justify-between"><Logo /><a href="#why" className="text-sm text-slate-400 transition hover:text-white">Why CloudPulse <ArrowUpRight size={14} className="ml-1 inline" /></a></header>
        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.05fr_.8fr] lg:gap-24">
          <section className="max-w-xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[.06] px-3 py-1.5 text-xs font-medium text-mint"><span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_#85f0ca]" /> YOUR API'S NEW FAVORITE WATCHDOG</div>
            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl">Know the moment<br />something <span className="text-mint">goes quiet.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">Your endpoints don't take breaks. Neither should your visibility. Keep every API in view with a little peace of mind built in.</p>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-mint" /> Free to get started</span>
              <span className="flex items-center gap-2"><Zap size={14} className="text-mint" /> Live checks</span>
              <span className="flex items-center gap-2"><LockKeyhole size={14} className="text-mint" /> Private by design</span>
            </div>
            <div className="preview-card mt-14 hidden max-w-lg rounded-2xl p-5 sm:block">
              <div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium text-white"><span className="h-2 w-2 rounded-full bg-mint" /> api.acme.com</div><span className="rounded-full bg-mint/10 px-2.5 py-1 text-[10px] font-medium text-mint">OPERATIONAL</span></div>
              <div className="flex h-[70px] items-end gap-1.5">{[32, 46, 39, 62, 51, 72, 58, 45, 70, 56, 83, 68, 61, 93, 73, 58, 82, 69, 100, 79, 63, 85, 72, 95, 78, 65, 87, 74, 98, 80, 68, 90, 75, 96, 82, 71, 93, 78, 100, 85].map((height, index) => <span key={index} className="w-full rounded-t-sm bg-gradient-to-t from-mint/30 to-mint/90" style={{ height: `${height}%`, opacity: 0.5 + (index % 4) * .12 }} />)}</div>
              <div className="mt-3 flex justify-between text-[10px] text-slate-500"><span>24 hours ago</span><span>Now</span></div>
            </div>
          </section>
          <section className="auth-card mx-auto w-full max-w-[410px] rounded-2xl p-7 sm:p-8">
            <div className="mb-7"><h2 className="text-xl font-semibold text-white">{mode === 'login' ? 'Welcome back' : 'Start monitoring'}</h2><p className="mt-1.5 text-sm text-slate-400">{mode === 'login' ? 'Sign in to your account to continue.' : 'Create your free CloudPulse account.'}</p></div>
            <form onSubmit={submit} className="space-y-4">
              {mode === 'register' && <label className="field-label">Name<input required minLength="2" maxLength="80" autoComplete="name" className="input-field" placeholder="How should we call you?" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>}
              <label className="field-label">Email address<input required type="email" autoComplete="email" className="input-field" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
              <label className="field-label">Password<input required type="password" minLength={mode === 'register' ? 8 : undefined} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} className="input-field" placeholder={mode === 'register' ? 'At least 8 characters' : 'Enter your password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
              {error && <p role="alert" className="rounded-lg border border-rose-400/20 bg-rose-400/[.06] px-3 py-2 text-xs text-rose-300">{error}</p>}
              <button disabled={busy} className="primary-button mt-2 w-full">{busy ? <LoaderCircle size={16} className="animate-spin" /> : mode === 'login' ? 'Sign in' : 'Create account'}{!busy && <ArrowUpRight size={15} />}</button>
            </form>
            <p className="mt-6 text-center text-xs text-slate-500">{mode === 'login' ? 'New to CloudPulse?' : 'Already have an account?'} <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} className="font-medium text-mint hover:underline">{mode === 'login' ? 'Create an account' : 'Sign in'}</button></p>
            <div className="mt-7 flex items-center justify-center gap-2 border-t border-line pt-5 text-[10px] text-slate-600"><LockKeyhole size={12} /> Your data stays yours. Always encrypted in transit.</div>
          </section>
        </div>
        <footer className="flex justify-between border-t border-white/[.06] pt-5 text-[10px] text-slate-600"><span>© 2025 CloudPulse</span><span>Built for the always-on internet.</span></footer>
      </div>
    </main>
  );
}

function StatusBadge({ status }) {
  const isUp = status === 'up';
  const isDown = status === 'down';
  return <span className={`status-badge ${isUp ? 'status-up' : isDown ? 'status-down' : 'status-unknown'}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{isUp ? 'Operational' : isDown ? 'Unreachable' : 'Not checked'}</span>;
}

function AddMonitorModal({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onAdd({ name, url });
      onClose();
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusy(false);
    }
  };
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}><section role="dialog" aria-modal="true" aria-labelledby="modal-heading" className="modal-card w-full max-w-md rounded-2xl p-6"><div className="mb-6 flex items-start justify-between"><div><h2 id="modal-heading" className="text-lg font-semibold text-white">Add a monitor</h2><p className="mt-1 text-xs text-slate-400">Start keeping an eye on an endpoint.</p></div><button aria-label="Close dialog" onClick={onClose} className="icon-button"><X size={16} /></button></div><form onSubmit={submit} className="space-y-4"><label className="field-label">Monitor name<input required maxLength="100" className="input-field" placeholder="e.g. Production API" value={name} onChange={(e) => setName(e.target.value)} /></label><label className="field-label">Endpoint URL<input required type="url" maxLength="2048" pattern="https?://.+" className="input-field" placeholder="https://api.yourcompany.com/health" value={url} onChange={(e) => setUrl(e.target.value)} /><span className="mt-1 block text-[10px] font-normal text-slate-600">Public HTTP and HTTPS endpoints only.</span></label>{error && <p role="alert" className="text-xs text-rose-300">{error}</p>}<div className="flex justify-end gap-2 pt-2"><button type="button" onClick={onClose} className="secondary-button">Cancel</button><button disabled={busy} className="primary-button">{busy ? <LoaderCircle size={15} className="animate-spin" /> : <Plus size={15} />} Add monitor</button></div></form></section></div>;
}

function Sidebar({ user, active, onNavigate, onLogout, open, onClose }) {
  const nav = [
    { group: 'WORKSPACE', items: [{ id: 'overview', label: 'Overview', icon: Gauge }, { id: 'monitors', label: 'Monitors', icon: Activity }, { id: 'incidents', label: 'Incidents', icon: Bell }] },
    { group: 'PREFERENCES', items: [{ id: 'settings', label: 'Settings', icon: Settings, soon: true }, { id: 'help', label: 'Help & support', icon: CircleHelp, soon: true }] },
  ];
  return <>
    {open && <button aria-label="Close menu backdrop" className="sidebar-backdrop md:hidden" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="flex h-[68px] items-center justify-between border-b border-line px-5"><Logo small /><button className="icon-button md:hidden" onClick={onClose} aria-label="Close navigation"><X size={17} /></button></div>
      <button className="workspace-button mx-4 mt-5 flex w-[calc(100%-2rem)] items-center gap-3 rounded-lg border border-line p-2.5 text-left"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-mint/10 text-mint"><Cloud size={16} /></span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium text-slate-200">Personal workspace</span><span className="mt-0.5 block text-[10px] text-slate-500">Free plan</span></span><ChevronDown size={14} className="text-slate-500" /></button>
      <nav className="mt-8 space-y-7 px-3">{nav.map((section) => <div key={section.group}><p className="mb-2 px-3 text-[9px] font-semibold tracking-[.15em] text-slate-600">{section.group}</p><div className="space-y-1">{section.items.map(({ id, label, icon: Icon, soon }) => <button key={id} onClick={() => !soon && onNavigate(id)} disabled={soon} className={`nav-item ${active === id ? 'nav-active' : ''} ${soon ? 'opacity-50' : ''}`}><Icon size={16} strokeWidth={1.8} /><span className="flex-1">{label}</span>{soon && <span className="text-[8px] uppercase tracking-wider text-slate-600">Soon</span>}</button>)}</div></div>)}</nav>
      <div className="absolute bottom-0 left-0 right-0 border-t border-line p-3"><div className="flex items-center gap-2.5 rounded-lg p-2"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-mint/30 to-blue-400/20 text-xs font-medium text-mint">{user?.name?.slice(0, 1).toUpperCase() || 'U'}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium text-slate-200">{user?.name}</p><p className="truncate text-[10px] text-slate-500">{user?.email}</p></div><button onClick={onLogout} aria-label="Sign out" title="Sign out" className="icon-button"><LogOut size={15} /></button></div></div>
    </aside>
  </>;
}

function MonitorRow({ monitor, onCheck, onDelete, busy }) {
  const host = (() => { try { return new URL(monitor.url).host; } catch { return monitor.url; } })();
  return <tr><td><div className="flex items-center gap-3"><span className="monitor-icon"><Globe2 size={16} /></span><div className="min-w-0"><p className="truncate text-xs font-medium text-slate-200">{monitor.name}</p><a href={monitor.url} target="_blank" rel="noreferrer" className="mt-1 flex items-center gap-1 truncate text-[10px] text-slate-500 hover:text-mint">{host}<ArrowUpRightFromSquare size={10} /></a></div></div></td><td><StatusBadge status={monitor.status} /></td><td className="text-xs text-slate-400">{monitor.responseTime == null ? '—' : `${monitor.responseTime} ms`}</td><td className="text-xs text-slate-500">{formatDate(monitor.lastChecked)}</td><td><div className="flex justify-end gap-1"><button disabled={busy} aria-label={`Check ${monitor.name}`} onClick={() => onCheck(monitor._id)} className="icon-button">{busy ? <LoaderCircle size={14} className="animate-spin" /> : <RefreshCw size={14} />}</button><button aria-label={`Delete ${monitor.name}`} onClick={() => onDelete(monitor._id)} className="icon-button hover:!text-rose-300"><Trash2 size={14} /></button></div></td></tr>;
}

function IncidentList({ incidents, onUpdate, busyIds }) {
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [notes, setNotes] = useState({});
  const visibleIncidents = incidents.filter((incident) =>
    (severityFilter === 'All' || incident.severity === severityFilter)
      && (statusFilter === 'All' || incident.status === statusFilter));

  return <section className="panel-card mt-5">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
      <div><h2 className="text-xs font-medium text-white">Incidents</h2><p className="mt-1 text-[10px] text-slate-500">{incidents.filter((incident) => incident.status !== 'Resolved').length} active · {incidents.filter((incident) => incident.status === 'Resolved').length} resolved</p></div>
      <div className="flex items-center gap-2">
        <label className="field-label flex items-center gap-2">Severity<select aria-label="Filter incidents by severity" className="input-field mt-0 w-auto py-2" value={severityFilter} onChange={(event) => setSeverityFilter(event.target.value)}><option>All</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></label>
        <label className="field-label flex items-center gap-2">Status<select aria-label="Filter incidents by status" className="input-field mt-0 w-auto py-2" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All</option><option>Open</option><option>Investigating</option><option>Resolved</option></select></label>
      </div>
    </div>
    {!visibleIncidents.length ? <div className="py-12 text-center text-xs text-slate-500">{incidents.length ? 'No incidents match these filters.' : 'No incidents yet. Failed monitor checks will open incidents here.'}</div> : <div className="divide-y divide-line">
      {visibleIncidents.map((incident) => {
        const nextStatus = incident.status === 'Open' ? 'Investigating' : incident.status === 'Investigating' ? 'Resolved' : null;
        const monitor = incident.monitor;
        return <article key={incident._id} className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2"><h3 className="text-sm font-medium text-white">{incident.title}</h3><span className={`status-badge ${incident.severity === 'Critical' ? 'status-down' : 'status-unknown'}`}>{incident.severity}</span><span className={`status-badge ${incident.status === 'Resolved' ? 'status-up' : 'status-unknown'}`}>{incident.status}</span></div>
              <p className="mt-1 text-[11px] text-slate-400">{monitor?.name || 'Monitor removed'}{monitor?.url ? ` · ${monitor.url}` : ''}</p>
              <p className="mt-2 text-xs text-slate-500">{incident.description}</p>
              <p className="mt-2 text-[10px] text-slate-600">Opened {formatDate(incident.createdAt)}{incident.updatedAt !== incident.createdAt ? ` · Updated ${formatDate(incident.updatedAt)}` : ''}</p>
            </div>
            {nextStatus && <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto"><input aria-label={`Triage note for ${incident.title}`} className="input-field mt-0 min-w-[180px] flex-1 py-2 sm:w-48" maxLength="2000" placeholder="Optional triage note" value={notes[incident._id] || ''} onChange={(event) => setNotes((current) => ({ ...current, [incident._id]: event.target.value }))} /><button disabled={busyIds.includes(incident._id)} onClick={async () => { if (await onUpdate(incident, nextStatus, notes[incident._id] || '')) setNotes((current) => ({ ...current, [incident._id]: '' })); }} className="secondary-button">{busyIds.includes(incident._id) ? <LoaderCircle size={13} className="animate-spin" /> : <Check size={13} />}{nextStatus === 'Resolved' ? 'Resolve' : 'Investigate'}</button></div>}
          </div>
          {!!incident.notes?.length && <div className="mt-4 border-l border-line pl-3"><p className="text-[9px] font-semibold uppercase tracking-wider text-slate-600">Triage notes</p>{incident.notes.slice(-2).map((note, index) => <p key={`${note.createdAt}-${index}`} className="mt-1 text-[10px] text-slate-400">{note.text} <span className="text-slate-600">· {formatDate(note.createdAt)}</span></p>)}</div>}
        </article>;
      })}
    </div>}
  </section>;
}

function EmptyState({ onAdd }) {
  return <div className="empty-state"><div className="empty-orbit"><div className="empty-core"><Activity size={23} className="text-mint" /></div><span className="orbit-dot" /></div><h3 className="mt-5 text-sm font-medium text-white">Nothing on the radar. Yet.</h3><p className="mt-1.5 max-w-xs text-xs leading-5 text-slate-500">Add your first endpoint and we'll help you keep a pulse on it.</p><button onClick={onAdd} className="primary-button mt-5"><Plus size={15} /> Add your first monitor</button></div>;
}

function Dashboard({ user, token, onLogout }) {
  const [monitors, setMonitors] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(false);
  const [busyIds, setBusyIds] = useState([]);
  const [busyIncidentIds, setBusyIncidentIds] = useState([]);
  const [active, setActive] = useState('overview');
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const load = useCallback(async () => {
    setError('');
    try {
      const data = await request('/monitors', { token });
      setMonitors(data.monitors);
      const incidentData = await request('/incidents', { token });
      setIncidents(incidentData.incidents);
    } catch (reason) {
      if (reason.message.includes('token') || reason.message.includes('Authentication')) onLogout();
      else setError(reason.message);
    } finally {
      setLoading(false);
    }
  }, [token, onLogout]);
  useEffect(() => { load(); }, [load]);
  const add = async (payload) => {
    const data = await request('/monitors', { token, method: 'POST', body: JSON.stringify(payload) });
    setMonitors((current) => [data.monitor, ...current]);
  };
  const check = async (id) => {
    setBusyIds((ids) => [...ids, id]);
    try {
      const { monitor } = await request(`/monitors/${id}/check`, { token, method: 'POST' });
      setMonitors((current) => current.map((item) => item._id === id ? monitor : item));
      const incidentData = await request('/incidents', { token });
      setIncidents(incidentData.incidents);
    } catch (reason) {
      setError(reason.message);
    } finally {
      setBusyIds((ids) => ids.filter((item) => item !== id));
    }
  };
  const updateIncident = async (incident, status, note) => {
    setBusyIncidentIds((ids) => [...ids, incident._id]);
    try {
      const { incident: updated } = await request(`/incidents/${incident._id}`, {
        token,
        method: 'PATCH',
        body: JSON.stringify({ status, ...(note.trim() ? { note } : {}) }),
      });
      setIncidents((current) => current.map((item) => item._id === updated._id ? updated : item));
    } catch (reason) {
      setError(reason.message);
      return false;
    } finally {
      setBusyIncidentIds((ids) => ids.filter((id) => id !== incident._id));
    }
    return true;
  };
  const remove = async (id) => {
    if (!window.confirm('Remove this monitor?')) return;
    try {
      await request(`/monitors/${id}`, { token, method: 'DELETE' });
      setMonitors((current) => current.filter((item) => item._id !== id));
    } catch (reason) {
      setError(reason.message);
    }
  };
  const filtered = useMemo(() => monitors.filter((monitor) => `${monitor.name} ${monitor.url}`.toLowerCase().includes(search.toLowerCase())), [monitors, search]);
  const upCount = monitors.filter((monitor) => monitor.status === 'up').length;
  const checked = monitors.filter((monitor) => monitor.lastChecked);
  const uptime = checked.length ? `${Math.round((upCount / checked.length) * 100)}%` : '—';
  const latency = checked.length ? `${Math.round(checked.reduce((sum, monitor) => sum + (monitor.responseTime || 0), 0) / checked.length)} ms` : '—';
  const pageTitle = active === 'monitors' ? 'Monitors' : active === 'incidents' ? 'Incidents' : 'Overview';
  const downCount = monitors.filter((monitor) => monitor.status === 'down').length;
  const unknownCount = monitors.filter((monitor) => monitor.status === 'unknown').length;
  const systemStatus = downCount ? `Degraded · ${downCount} unreachable` : unknownCount ? `Monitoring · ${unknownCount} unchecked` : 'All systems operational';

  return <div className="dashboard-shell min-h-screen">
    <Sidebar user={user} active={active} onNavigate={(id) => { setActive(id); setMobileOpen(false); }} onLogout={onLogout} open={mobileOpen} onClose={() => setMobileOpen(false)} />
    <div className="dashboard-main md:ml-[240px]">
      <header className="topbar"><div className="flex items-center gap-3"><button className="icon-button md:hidden" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={18} /></button><div className="hidden text-[10px] text-slate-600 sm:block">Workspace <span className="mx-1.5">/</span> <span className="text-slate-400">{pageTitle}</span></div><span className="text-xs font-medium text-white sm:hidden">{pageTitle}</span></div><div className="flex items-center gap-2"><span className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] sm:flex ${downCount ? 'border-rose-400/20 text-rose-300' : 'border-line text-slate-500'}`}><span className={`h-1.5 w-1.5 rounded-full ${downCount ? 'bg-rose-400' : 'bg-mint'}`} />{systemStatus}</span><button aria-label="Notifications" className="icon-button"><Bell size={16} /></button><div className="ml-1 h-6 w-px bg-line" /><button className="flex items-center gap-2 rounded-lg px-1 py-1.5 hover:bg-white/[.03]"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint/10 text-[10px] font-semibold text-mint">{user?.name?.[0]?.toUpperCase()}</span><ChevronDown size={13} className="text-slate-500" /></button></div></header>
      <main className="content-wrap mx-auto max-w-[1240px] px-5 pb-12 pt-8 md:px-9">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><div className="flex items-center gap-2 text-[10px] uppercase tracking-[.13em] text-mint"><Sparkles size={12} /> YOUR CONTROL ROOM</div><h1 className="mt-2 text-2xl font-semibold tracking-[-.04em] text-white">{active === 'incidents' ? 'Incident triage' : active === 'monitors' ? 'Your monitors' : `Good to see you, ${user?.name?.split(' ')[0] || 'there'}.`}</h1><p className="mt-1 text-xs text-slate-500">{active === 'incidents' ? 'Review monitor failures, add triage notes, and resolve incidents.' : active === 'monitors' ? 'Everything you’re keeping an eye on.' : 'Here’s what’s happening with your endpoints.'}</p></div><div className="flex gap-2"><button onClick={load} className="secondary-button"><RefreshCw size={13} /> Refresh</button>{active !== 'incidents' && <button onClick={() => setModal(true)} className="primary-button"><Plus size={15} /> Add monitor</button>}</div></div>
        {error && <div role="alert" className="mb-5 flex items-center justify-between rounded-lg border border-rose-400/20 bg-rose-400/[.06] px-4 py-3 text-xs text-rose-300">{error}<button onClick={() => setError('')} aria-label="Dismiss error"><X size={14} /></button></div>}
        {active === 'incidents' ? <IncidentList incidents={incidents} onUpdate={updateIncident} busyIds={busyIncidentIds} /> : <>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {[{ label: 'Total monitors', value: monitors.length, icon: Server, hint: 'All endpoints' }, { label: 'Operational', value: upCount, icon: ShieldCheck, hint: monitors.length ? `${Math.round(upCount / monitors.length * 100)}% of monitors` : 'Waiting for first check' }, { label: 'Average response', value: latency, icon: Zap, hint: 'Across checked endpoints' }, { label: 'Uptime', value: uptime, icon: Activity, hint: 'Based on latest checks' }].map(({ label, value, icon: Icon, hint }, index) => <div key={label} className="stat-card"><div className="flex items-center justify-between"><span className="text-[10px] text-slate-500">{label}</span><Icon size={15} className={index === 1 ? 'text-mint' : 'text-slate-500'} /></div><p className="mt-3 text-2xl font-semibold tracking-[-.04em] text-white">{loading ? <span className="inline-block h-7 w-12 animate-pulse rounded bg-white/[.06]" /> : value}</p><p className="mt-1 text-[9px] text-slate-600">{hint}</p></div>)}
        </div>
        <section className="panel-card mt-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4"><div><h2 className="text-xs font-medium text-white">Monitored endpoints</h2><p className="mt-1 text-[10px] text-slate-500">{monitors.length} endpoint{monitors.length === 1 ? '' : 's'} in your workspace</p></div><div className="flex items-center gap-2"><label className="search-field"><Search size={13} /><input aria-label="Search monitors" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." /></label><button onClick={() => monitors.forEach((monitor) => check(monitor._id))} disabled={!monitors.length} title="Check all endpoints" className="icon-button"><RefreshCw size={14} /></button></div></div>
          {loading ? <div className="flex justify-center py-16"><LoaderCircle className="animate-spin text-mint" size={22} /></div> : !monitors.length ? <EmptyState onAdd={() => setModal(true)} /> : !filtered.length ? <div className="py-12 text-center text-xs text-slate-500">No monitors match “{search}”.</div> : <div className="overflow-x-auto"><table className="monitor-table w-full min-w-[690px]"><thead><tr><th>MONITOR</th><th>STATUS</th><th>LATENCY</th><th>LAST CHECKED</th><th><span className="sr-only">ACTIONS</span></th></tr></thead><tbody>{filtered.map((monitor) => <MonitorRow key={monitor._id} monitor={monitor} onCheck={check} onDelete={remove} busy={busyIds.includes(monitor._id)} />)}</tbody></table></div>}
        </section>
        <div className="mt-4 flex items-center gap-2 text-[9px] text-slate-600"><Clock3 size={12} /> Run checks on demand by opening a monitor's refresh icon.</div>
        </>}
      </main>
    </div>
    {modal && <AddMonitorModal onClose={() => setModal(false)} onAdd={add} />}
  </div>;
}

export default function App() {
  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(initialUser);
  const onAuth = (newToken, newUser) => {
    localStorage.setItem('cloudpulse-token', newToken);
    localStorage.setItem('cloudpulse-user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };
  const logout = useCallback(() => {
    localStorage.removeItem('cloudpulse-token');
    localStorage.removeItem('cloudpulse-user');
    setToken(null);
    setUser(null);
  }, []);
  return token && user ? <Dashboard user={user} token={token} onLogout={logout} /> : <AuthScreen onAuth={onAuth} />;
}
