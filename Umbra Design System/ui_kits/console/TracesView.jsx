const { Badge, Tag, Icon, IconButton, Input, Button, Card } = window.UmbraDesignSystem_07b315;

const RUNS = [
  ['run_8f21ac', 'Billing triage', 'Passed', 'success', '1.4s', '$0.014', '10:41:02'],
  ['run_8f2199', 'Support digest', 'Passed', 'success', '0.9s', '$0.006', '10:38:55'],
  ['run_8f2181', 'Security intake', 'Blocked', 'warning', '2.2s', '$0.021', '10:31:10'],
  ['run_8f2172', 'Billing triage', 'Failed', 'danger', '30.0s', '$0.048', '10:22:47'],
  ['run_8f2160', 'Release notes', 'Passed', 'success', '3.1s', '$0.033', '09:58:04'],
];
const SPANS = [['agent.plan', 8, 22], ['ledger.search', 26, 34], ['model.generate', 58, 30], ['refunds.create', 88, 8]];

function TracesView() {
  const [sel, setSel] = React.useState('run_8f21ac');
  return (
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 8, padding: '12px 20px', borderBottom: '1px solid var(--hairline)', alignItems: 'center' }}>
          <div style={{ width: 260 }}><Input placeholder="Filter runs…" /></div>
          <Button variant="secondary" size="sm" icon="filter">Status</Button>
          <Button variant="secondary" size="sm" icon="clock">Last 24h</Button>
          <div style={{ flex: 1 }} />
          <IconButton icon="refresh-cw" label="Refresh" />
        </div>
        <div style={{ overflow: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 110px 70px 70px 80px', padding: '10px 20px', font: 'var(--text-caption)', color: 'var(--ink-subtle)', borderBottom: '1px solid var(--hairline)' }}>
            <span>Run</span><span>Agent</span><span>Status</span><span>Latency</span><span>Cost</span><span>Time</span>
          </div>
          {RUNS.map(([id, agent, status, tone, lat, cost, time]) => (
            <div key={id} onClick={() => setSel(id)}
              style={{ display: 'grid', gridTemplateColumns: '150px 1fr 110px 70px 70px 80px', alignItems: 'center', padding: '11px 20px', borderBottom: '1px solid var(--hairline)', cursor: 'pointer', background: sel === id ? 'var(--surface-1)' : 'transparent', font: 'var(--text-caption)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: sel === id ? 'var(--ink)' : 'var(--ink-muted)' }}>{id}</span>
              <span style={{ color: 'var(--ink-muted)' }}>{agent}</span>
              <span><Badge tone={tone} dot>{status}</Badge></span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-subtle)' }}>{lat}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-subtle)' }}>{cost}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-tertiary)' }}>{time}</span>
            </div>
          ))}
        </div>
      </div>
      <aside style={{ width: 320, flex: 'none', borderLeft: '1px solid var(--hairline)', padding: 20, overflow: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Tag mono>{sel}</Tag><Badge tone="success" dot>Passed</Badge>
        </div>
        <p className="u-eyebrow" style={{ margin: '24px 0 10px' }}>Span waterfall</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SPANS.map(([name, left, width]) => (
            <div key={name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--text-caption)', color: 'var(--ink-subtle)', marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{name}</span><span>{Math.round(width * 14)}ms</span>
              </div>
              <div style={{ height: 6, background: 'var(--surface-2)', borderRadius: 9999, position: 'relative' }}>
                <div style={{ position: 'absolute', left: left + '%', width: width + '%', top: 0, bottom: 0, background: 'var(--accent)', borderRadius: 9999 }} />
              </div>
            </div>
          ))}
        </div>
        <p className="u-eyebrow" style={{ margin: '24px 0 10px' }}>Metadata</p>
        {[['Model', 'umbra-core'], ['Environment', 'production'], ['Tokens', '1,842 in / 311 out'], ['Revision', '14'], ['Guardrails', 'pii, tone']].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--text-caption)', padding: '5px 0', borderBottom: '1px solid var(--hairline)' }}>
            <span style={{ color: 'var(--ink-subtle)' }}>{k}</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>{v}</span>
          </div>
        ))}
      </aside>
    </div>
  );
}
Object.assign(window, { TracesView });
