const { Badge, Tag, Avatar, Icon } = window.UmbraDesignSystem_07b315;

const ROWS = [
  ['Route billing questions to finance', 'Live', 'success', 'umbra-core', '380ms'],
  ['Summarise support threads nightly', 'Live', 'success', 'umbra-fast', '210ms'],
  ['Draft release notes from commits', 'Draft', 'neutral', 'umbra-reason', '—'],
  ['Classify inbound security reports', 'Degraded', 'warning', 'umbra-core', '1.9s'],
];

/** In-page recreation of the console, used as the marketing "product screenshot". */
function ProductCapture({ height = 340 }) {
  return (
    <div style={{ display: 'flex', height, background: 'var(--canvas)', border: '1px solid var(--hairline)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
      <aside style={{ width: 168, borderRight: '1px solid var(--hairline)', padding: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px 12px' }}>
          <Avatar name="Acme Research" size={20} variant="accent" />
          <span style={{ font: 'var(--text-caption)', color: 'var(--ink-muted)' }}>acme-research</span>
        </div>
        {[['layout-grid', 'Overview'], ['bot', 'Agents'], ['activity', 'Traces'], ['flask-conical', 'Evals'], ['settings', 'Settings']].map(([ic, l], i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 6px', borderRadius: 'var(--radius-sm)', background: i === 1 ? 'var(--surface-2)' : 'transparent', color: i === 1 ? 'var(--ink)' : 'var(--ink-subtle)', font: 'var(--text-caption)' }}>
            <Icon name={ic} size={12} />{l}
          </div>
        ))}
      </aside>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ height: 40, borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px' }}>
          <span style={{ font: 'var(--text-body-sm)', fontWeight: 500 }}>Agents</span>
          <Badge tone="accent">4 active</Badge>
          <div style={{ flex: 1 }} />
          <Tag mono>p95 420ms</Tag>
        </div>
        {ROWS.map(([name, status, tone, model, lat]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', borderBottom: '1px solid var(--hairline)' }}>
            <Icon name="bot" size={13} style={{ color: 'var(--ink-tertiary)' }} />
            <span style={{ font: 'var(--text-caption)', color: 'var(--ink)', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
            <span style={{ font: 'var(--text-caption)', fontFamily: 'var(--font-mono)', color: 'var(--ink-tertiary)' }}>{model}</span>
            <span style={{ font: 'var(--text-caption)', fontFamily: 'var(--font-mono)', color: 'var(--ink-subtle)', width: 48, textAlign: 'right' }}>{lat}</span>
            <Badge tone={tone} dot>{status}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
Object.assign(window, { ProductCapture });
