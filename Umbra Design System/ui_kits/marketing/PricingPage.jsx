const { Button, Card, Tabs, Badge, Icon } = window.UmbraDesignSystem_07b315;

const TIERS = [
  ['Free', { Monthly: '$0', Annual: '$0' }, 'For a first agent and a weekend spike.', ['2 seats', '1 environment', '10k traced runs / mo', 'Community support'], 'secondary'],
  ['Team', { Monthly: '$24', Annual: '$19' }, 'For product teams shipping agents weekly.', ['Unlimited seats', 'Preview environments', '1M traced runs / mo', 'Eval gating on deploy', 'Email support'], 'primary'],
  ['Enterprise', { Monthly: 'Custom', Annual: 'Custom' }, 'For regulated teams and private deployments.', ['SSO + SCIM', 'Private gateway region', 'Audit log export', 'Custom guardrail policies', 'Dedicated engineer'], 'secondary'],
];

const MATRIX = [['Traced runs', '10k / mo', '1M / mo', 'Unlimited'], ['Environments', '1', 'Unlimited', 'Unlimited'], ['Eval gating', '—', 'Yes', 'Yes'], ['Guardrail policies', 'Defaults', 'Custom', 'Custom + review'], ['Data retention', '7 days', '30 days', 'Configurable'], ['Support', 'Community', 'Email', 'Dedicated']];

function PricingPage() {
  const [cycle, setCycle] = React.useState('Annual');
  return (
    <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '80px 24px 96px' }}>
      <div style={{ textAlign: 'center' }}>
        <p className="u-eyebrow" style={{ margin: 0 }}>Pricing</p>
        <h1 className="u-display-md" style={{ margin: '12px 0 16px' }}>Priced per seat, not per surprise</h1>
        <p className="u-body" style={{ color: 'var(--ink-subtle)', maxWidth: 480, margin: '0 auto' }}>Traced runs are included at every tier. Inference is billed at cost through the gateway.</p>
        <div style={{ display: 'inline-flex', marginTop: 28, padding: 3, border: '1px solid var(--hairline)', borderRadius: 9999 }}>
          <Tabs items={['Monthly', 'Annual']} value={cycle} onChange={setCycle} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 40, alignItems: 'start' }}>
        {TIERS.map(([name, price, blurb, feats, cta]) => (
          <Card key={name} variant={cta === 'primary' ? 'featured' : 'default'}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 className="u-card__title" style={{ margin: 0 }}>{name}</h2>
              {cta === 'primary' ? <Badge tone="accent">Recommended</Badge> : null}
            </div>
            <p style={{ font: 'var(--text-headline)', letterSpacing: 'var(--track-headline)', margin: '16px 0 4px' }}>
              {price[cycle]}<span style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)' }}>{price[cycle].startsWith('$') && price[cycle] !== '$0' ? ' / seat / mo' : ''}</span>
            </p>
            <p className="u-card__body" style={{ marginBottom: 20 }}>{blurb}</p>
            <Button variant={cta} block>{name === 'Enterprise' ? 'Contact sales' : 'Start with ' + name}</Button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--hairline)' }}>
              {feats.map(ft => (
                <div key={ft} style={{ display: 'flex', gap: 8, alignItems: 'center', font: 'var(--text-body-sm)', color: 'var(--ink-muted)' }}>
                  <Icon name="check" size={13} style={{ color: 'var(--accent-hover)' }} />{ft}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 64 }}>
        <h2 className="u-card-title" style={{ margin: '0 0 16px' }}>Compare tiers</h2>
        <Card flush>
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', font: 'var(--text-caption)', color: 'var(--ink-subtle)', padding: '12px 20px', borderBottom: '1px solid var(--hairline)' }}>
            <span>Capability</span><span>Free</span><span>Team</span><span>Enterprise</span>
          </div>
          {MATRIX.map((row, i) => (
            <div key={row[0]} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1fr', font: 'var(--text-body-sm)', color: 'var(--ink-muted)', padding: '14px 20px', borderBottom: i === MATRIX.length - 1 ? 'none' : '1px solid var(--hairline)' }}>
              <span style={{ color: 'var(--ink)' }}>{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span><span>{row[3]}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
Object.assign(window, { PricingPage });
