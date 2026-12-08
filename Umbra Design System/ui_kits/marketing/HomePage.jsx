const { Button, Card, Badge, Tag, CodeBlock, Icon, Avatar } = window.UmbraDesignSystem_07b315;

const FEATURES = [
  ['bot', 'Agents', 'Define behaviour once, run it on every model. Versioned revisions, instant rollback.'],
  ['activity', 'Traces', 'Every tool call, token and retry on one timeline. Filter by latency, cost or failure.'],
  ['flask-conical', 'Evals', 'Freeze a failure as a test case. Regressions block the deploy, not the customer.'],
  ['shield', 'Guardrails', 'Policy checks run before and after generation, with a full audit trail.'],
  ['gauge', 'Gateway', 'One endpoint, provider failover, per-team budgets and rate limits.'],
  ['git-branch', 'Environments', 'Preview branches per pull request. Promote when the evals are green.'],
];

function Section({ children, pad = 96 }) {
  return <section style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: `${pad}px 24px` }}>{children}</section>;
}

function HomePage() {
  return (
    <div>
      <div style={{ position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--hairline)' }}>
        <div style={{ position: 'absolute', top: -260, left: '50%', width: 900, height: 500, transform: 'translateX(-50%)', background: 'radial-gradient(closest-side, rgba(110,92,246,0.30), transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        <Section pad={80}>
          <div style={{ position: 'relative', textAlign: 'center', maxWidth: 780, margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', marginBottom: 24 }}><Badge tone="accent"><Icon name="sparkles" size={11} />Umbra 3 is out</Badge></div>
            <h1 className="u-display-lg" style={{ margin: 0 }}>Ship agents you can actually trust</h1>
            <p className="u-body-lg" style={{ color: 'var(--ink-subtle)', maxWidth: 560, margin: '20px auto 0', textWrap: 'pretty' }}>
              Umbra is the platform for building, evaluating and operating AI agents — with the traces, evals and guardrails production work demands.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32 }}>
              <Button size="lg" iconEnd="arrow-right">Start building</Button>
              <Button size="lg" variant="secondary">Book a walkthrough</Button>
            </div>
            <p style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', marginTop: 16 }}>Free for two seats. No credit card.</p>
          </div>
          <div style={{ marginTop: 64 }}>
            <Card variant="screenshot" style={{ position: 'relative' }}><ProductCapture /></Card>
          </div>
        </Section>
      </div>

      <Section pad={48}>
        <p className="u-eyebrow" style={{ textAlign: 'center', margin: 0 }}>Trusted by engineering teams at</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 48, flexWrap: 'wrap', marginTop: 24, color: 'var(--ink-tertiary)' }}>
          {['NORTHWIND', 'Lumen', 'Fieldwork', 'Arcpoint', 'Verity', 'Tessellate'].map(n => (
            <span key={n} style={{ font: '500 15px/1 var(--font-display)', letterSpacing: '-0.3px' }}>{n}</span>
          ))}
        </div>
      </Section>

      <Section>
        <p className="u-eyebrow" style={{ margin: 0 }}>Platform</p>
        <h2 className="u-display-md" style={{ margin: '12px 0 0', maxWidth: 560 }}>Everything between a prompt and production</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 40 }}>
          {FEATURES.map(([ic, title, body]) => (
            <Card key={title} interactive>
              <Icon name={ic} size={18} style={{ color: 'var(--accent-hover)', marginBottom: 14 }} />
              <h3 className="u-card__title">{title}</h3>
              <p className="u-card__body">{body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section pad={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center', padding: '96px 0' }}>
          <div>
            <p className="u-eyebrow" style={{ margin: 0 }}>SDK</p>
            <h2 className="u-display-md" style={{ margin: '12px 0 16px' }}>Four lines to a traced run</h2>
            <p className="u-body" style={{ color: 'var(--ink-subtle)', maxWidth: 420 }}>Typed SDKs for TypeScript and Python. Runs stream by default, and every call lands in your trace view with cost and latency attached.</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}><Tag mono>@umbra/sdk</Tag><Tag mono>umbra-py</Tag></div>
          </div>
          <CodeBlock filename="triage.ts" code={'import { umbra } from "@umbra/sdk"\n\n// every run is traced and billed to the team budget\nconst run = await umbra.agents.run("triage", {\n  input: ticket.body,\n  guardrails: ["pii", "tone"]\n})\n\nconsole.log(run.output, run.trace.url)'} />
        </div>
      </Section>

      <Section pad={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, paddingBottom: 96 }}>
          {[['We moved from three notebooks and a spreadsheet to one platform. Evals now gate every deploy, and nobody argues about whether a change helped.', 'Ada Ling', 'Staff engineer, Northwind'],
            ['The trace view paid for itself the first week. We found a retry loop that was quietly doubling our inference bill.', 'Marcus Oyelaran', 'Head of platform, Lumen']].map(([q, n, r]) => (
            <Card key={n} style={{ padding: 32 }}>
              <p className="u-body-lg" style={{ margin: 0, color: 'var(--ink-muted)', textWrap: 'pretty' }}>“{q}”</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 24 }}>
                <Avatar name={n} size={36} />
                <div><p style={{ font: 'var(--text-body-sm)', margin: 0 }}>{n}</p><p style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', margin: 0 }}>{r}</p></div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section pad={0}>
        <div style={{ marginBottom: 96 }}>
          <Card style={{ padding: 48, textAlign: 'center' }}>
            <h2 className="u-headline" style={{ margin: 0 }}>Put your first agent in production today</h2>
            <p className="u-body" style={{ color: 'var(--ink-subtle)', margin: '12px 0 24px' }}>Two seats free, forever. Bring your own keys or use the gateway.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <Button size="lg">Start building</Button>
              <Button size="lg" variant="tertiary" iconEnd="arrow-up-right">Read the docs</Button>
            </div>
          </Card>
        </div>
      </Section>
    </div>
  );
}
Object.assign(window, { HomePage });
