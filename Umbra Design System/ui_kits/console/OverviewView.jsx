const { Card, Badge, Tag, Button, Icon } = window.UmbraDesignSystem_07b315;

const STATS = [['Runs today', '1,284', '+12%'], ['p95 latency', '380ms', '-40ms'], ['Guardrail blocks', '3', '—'], ['Spend today', '$18.40', '+$2.10']];
const ACTIVITY = [
  ['Billing triage promoted to production', 'revision 14', 'success', '6m ago'],
  ['Eval suite passed on preview/pr-482', '142 cases', 'success', '24m ago'],
  ['Security intake blocked a run', 'pii guardrail', 'warning', '1h ago'],
  ['Release notes agent still in draft', 'no revision', 'neutral', '3h ago'],
];

function OverviewView() {
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {STATS.map(([k, v, d]) => (
          <Card key={k} style={{ padding: 18 }}>
            <p className="u-card__eyebrow" style={{ margin: '0 0 10px' }}>{k}</p>
            <p style={{ font: 'var(--text-headline)', letterSpacing: 'var(--track-headline)', margin: 0 }}>{v}</p>
            <p style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', margin: '6px 0 0', fontFamily: 'var(--font-mono)' }}>{d} vs yesterday</p>
          </Card>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginTop: 16 }}>
        <Card flush>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--hairline)', display: 'flex', alignItems: 'center' }}>
            <span style={{ font: 'var(--text-body-sm)', fontWeight: 500 }}>Recent activity</span>
            <div style={{ flex: 1 }} /><Button variant="tertiary" size="sm" iconEnd="arrow-right">All events</Button>
          </div>
          {ACTIVITY.map(([title, meta, tone, when], i) => (
            <div key={title} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 18px', borderBottom: i === ACTIVITY.length - 1 ? 'none' : '1px solid var(--hairline)' }}>
              <Badge tone={tone} dot>{tone === 'success' ? 'ok' : tone === 'warning' ? 'blocked' : 'draft'}</Badge>
              <span style={{ font: 'var(--text-body-sm)', color: 'var(--ink)', flex: 1 }}>{title}</span>
              <Tag mono>{meta}</Tag>
              <span style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', width: 60, textAlign: 'right' }}>{when}</span>
            </div>
          ))}
        </Card>
        <Card>
          <p className="u-card__eyebrow">Latency, last 24h</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 120, marginTop: 8 }}>
            {[38, 44, 30, 52, 61, 48, 40, 57, 72, 66, 51, 44, 39, 47, 58, 63, 55, 42, 36, 49].map((h, i) => (
              <div key={i} style={{ flex: 1, height: h + '%', background: i === 8 ? 'var(--accent)' : 'var(--surface-4)', borderRadius: 2 }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--text-caption)', color: 'var(--ink-tertiary)', marginTop: 10, fontFamily: 'var(--font-mono)' }}>
            <span>00:00</span><span>12:00</span><span>now</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
Object.assign(window, { OverviewView });
