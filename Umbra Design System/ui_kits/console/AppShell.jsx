const { Icon, Avatar, Badge, IconButton, Tabs, Tooltip, Button } = window.UmbraDesignSystem_07b315;

const NAV = [['layout-grid', 'Overview'], ['bot', 'Agents'], ['activity', 'Traces'], ['flask-conical', 'Evals'], ['settings', 'Settings']];
const AGENTS = ['Billing triage', 'Support digest', 'Release notes', 'Security intake'];

function Sidebar({ nav, setNav, agent, setAgent }) {
  return (
    <aside style={{ width: 224, flex: 'none', borderRight: '1px solid var(--hairline)', display: 'flex', flexDirection: 'column', background: 'var(--canvas)' }}>
      <div style={{ height: 48, borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px' }}>
        <Avatar name="Northwind" size={22} variant="accent" />
        <span style={{ font: 'var(--text-body-sm)', fontWeight: 500, flex: 1 }}>northwind</span>
        <Icon name="chevrons-up-down" size={13} style={{ color: 'var(--ink-tertiary)' }} />
      </div>
      <nav style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(([ic, label]) => (
          <button key={label} onClick={() => setNav(label)}
            style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '6px 8px', border: 0, borderRadius: 'var(--radius-sm)', cursor: 'pointer', font: 'var(--text-body-sm)', textAlign: 'left', background: nav === label ? 'var(--surface-2)' : 'transparent', color: nav === label ? 'var(--ink)' : 'var(--ink-subtle)' }}>
            <Icon name={ic} size={13} />{label}
          </button>
        ))}
      </nav>
      <div style={{ padding: '12px 8px 8px', borderTop: '1px solid var(--hairline)', margin: '8px 0 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 8px' }}>
          <span className="u-eyebrow">Agents</span>
          <IconButton icon="plus" size="sm" label="New agent" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {AGENTS.map(a => (
            <button key={a} onClick={() => { setAgent(a); setNav('Agents'); }}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 8px', border: 0, borderRadius: 'var(--radius-sm)', cursor: 'pointer', font: 'var(--text-caption)', textAlign: 'left', background: agent === a ? 'var(--surface-2)' : 'transparent', color: agent === a ? 'var(--ink)' : 'var(--ink-subtle)' }}>
              <span style={{ width: 5, height: 5, borderRadius: 9999, background: a === 'Release notes' ? 'var(--ink-tertiary)' : 'var(--success)' }} />{a}
            </button>
          ))}
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ borderTop: '1px solid var(--hairline)', padding: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar name="Ada Ling" size={24} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ font: 'var(--text-caption)', margin: 0, color: 'var(--ink)' }}>Ada Ling</p>
          <p style={{ font: 'var(--text-caption)', margin: 0, color: 'var(--ink-tertiary)' }}>Team plan</p>
        </div>
        <Tooltip label="Help & docs"><IconButton icon="circle-help" size="sm" label="Help" /></Tooltip>
      </div>
    </aside>
  );
}

function TopBar({ title, tabs, tab, setTab, right }) {
  return (
    <header style={{ borderBottom: '1px solid var(--hairline)', padding: '0 20px', display: 'flex', alignItems: 'center', gap: 20, height: 48, flex: 'none' }}>
      <span style={{ font: 'var(--text-body-sm)', fontWeight: 500 }}>{title}</span>
      {tabs ? <div style={{ alignSelf: 'stretch', display: 'flex', alignItems: 'flex-end' }}><Tabs variant="underline" items={tabs} value={tab} onChange={setTab} /></div> : null}
      <div style={{ flex: 1 }} />
      {right}
    </header>
  );
}
Object.assign(window, { Sidebar, TopBar });
