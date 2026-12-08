const { Badge, Tag, Icon } = window.UmbraDesignSystem_07b315;

const ENTRIES = [
  ['3.4', 'Aug 12, 2026', 'Eval gating on preview branches', 'Preview environments now run the full eval suite before a promote is allowed. Failures link straight to the offending trace.', ['Evals', 'Environments'], 'accent'],
  ['3.3', 'Jul 29, 2026', 'Cost attribution per tool call', 'Traces break spend down by tool call, not just by run. Budgets can now be set per team and per agent.', ['Traces', 'Gateway'], 'neutral'],
  ['3.2', 'Jul 08, 2026', 'Guardrail policy editor', 'Write pre- and post-generation checks in the console, version them, and roll back without a deploy.', ['Guardrails'], 'neutral'],
  ['3.1', 'Jun 20, 2026', 'Provider failover', 'The gateway retries across providers on 5xx and rate limits, keeping the trace as a single run.', ['Gateway'], 'neutral'],
];

function ChangelogPage() {
  return (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: '80px 24px 96px' }}>
      <p className="u-eyebrow" style={{ margin: 0 }}>Changelog</p>
      <h1 className="u-display-md" style={{ margin: '12px 0 8px' }}>What we shipped</h1>
      <p className="u-body" style={{ color: 'var(--ink-subtle)' }}>Every release, in order. Subscribe for the weekly digest.</p>
      <div style={{ marginTop: 40 }}>
        {ENTRIES.map(([v, date, title, body, tags, tone]) => (
          <article key={v} style={{ padding: '24px 0', borderBottom: '1px solid var(--hairline)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Tag mono>v{v}</Tag>
              <span style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)' }}>{date}</span>
              {tone === 'accent' ? <Badge tone="accent">Latest</Badge> : null}
            </div>
            <h2 className="u-card-title" style={{ margin: '12px 0 8px' }}>{title}</h2>
            <p className="u-body" style={{ color: 'var(--ink-subtle)', margin: 0, textWrap: 'pretty' }}>{body}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>{tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
Object.assign(window, { ChangelogPage });
