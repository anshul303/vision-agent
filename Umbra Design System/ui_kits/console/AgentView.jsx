const { Button, IconButton, Badge, Tag, Avatar, Icon, Select, CodeBlock, Tooltip } = window.UmbraDesignSystem_07b315;

const SEED = [
  { role: 'user', text: 'A customer says they were charged twice for the July invoice. What should the agent do?' },
  { role: 'agent', text: 'I checked the ledger for invoice NW-7741. There are two successful charges 4 seconds apart — the second is a client retry. I opened a refund for the duplicate and drafted a reply for approval.', tools: ['ledger.search', 'refunds.create', 'draft.reply'] },
];

function Message({ m }) {
  const isUser = m.role === 'user';
  return (
    <div style={{ display: 'flex', gap: 12, padding: '18px 0', borderBottom: '1px solid var(--hairline)' }}>
      {isUser ? <Avatar name="Ada Ling" size={26} /> : <Avatar name="Umbra" size={26} variant="accent" />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ font: 'var(--text-body-sm)', fontWeight: 500 }}>{isUser ? 'Ada Ling' : 'Billing triage'}</span>
          <span style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)' }}>{isUser ? '10:41' : '10:41'}</span>
          {!isUser ? <Badge tone="success" dot>Passed guardrails</Badge> : null}
        </div>
        <p className="u-body-sm" style={{ margin: 0, color: isUser ? 'var(--ink-muted)' : 'var(--ink)', textWrap: 'pretty' }}>{m.text}</p>
        {m.tools ? (
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            {m.tools.map(t => <Tag key={t} mono>{t}</Tag>)}
          </div>
        ) : null}
        {!isUser ? (
          <div style={{ display: 'flex', gap: 2, marginTop: 10 }}>
            <Tooltip label="Re-run with the same input"><IconButton icon="rotate-ccw" size="sm" label="Re-run" /></Tooltip>
            <Tooltip label="Open trace"><IconButton icon="activity" size="sm" label="Trace" /></Tooltip>
            <Tooltip label="Save as eval case"><IconButton icon="flask-conical" size="sm" label="Save eval" /></Tooltip>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function AgentView({ agent }) {
  const [msgs, setMsgs] = React.useState(SEED);
  const [draft, setDraft] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const send = () => {
    if (!draft.trim()) return;
    setMsgs(m => [...m, { role: 'user', text: draft }]);
    setDraft(''); setBusy(true);
    setTimeout(() => {
      setMsgs(m => [...m, { role: 'agent', text: 'Understood — I applied the same rule to the two other duplicated charges from July and logged all three refunds under one trace.', tools: ['ledger.search', 'refunds.create'] }]);
      setBusy(false);
    }, 900);
  };
  return (
    <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ flex: 1, overflow: 'auto', padding: '0 28px' }}>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {msgs.map((m, i) => <Message key={i} m={m} />)}
            {busy ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '18px 0', color: 'var(--ink-subtle)', font: 'var(--text-caption)' }}>
                <Icon name="loader" size={13} style={{ animation: 'u-spin 900ms linear infinite' }} />generating…
              </div>
            ) : null}
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--hairline)', padding: 20 }}>
          <div style={{ maxWidth: 720, margin: '0 auto', background: 'var(--surface-1)', border: '1px solid var(--hairline)', borderRadius: 'var(--radius-lg)', padding: 12 }}>
            <textarea className="u-input" style={{ border: 0, background: 'transparent', padding: 0, minHeight: 52, resize: 'none' }}
              placeholder={'Message ' + agent + '…'} value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
              <Tag mono>umbra-core</Tag><Tag>pii guardrail</Tag>
              <div style={{ flex: 1 }} />
              <IconButton icon="paperclip" size="sm" label="Attach" />
              <Button size="sm" icon="send" onClick={send} disabled={!draft.trim()}>Send</Button>
            </div>
          </div>
        </div>
      </div>
      <aside style={{ width: 280, flex: 'none', borderLeft: '1px solid var(--hairline)', padding: 20, overflow: 'auto' }}>
        <p className="u-eyebrow" style={{ margin: '0 0 12px' }}>Configuration</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <Select label="Model" options={['umbra-core', 'umbra-fast', 'umbra-reason']} />
          <Select label="Environment" options={['production', 'preview/pr-482']} />
          <div>
            <p className="u-label" style={{ marginBottom: 6 }}>Tools</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['ledger.search', 'refunds.create', 'draft.reply'].map(t => <Tag key={t} mono onRemove={() => {}}>{t}</Tag>)}
            </div>
          </div>
          <div style={{ paddingTop: 14, borderTop: '1px solid var(--hairline)' }}>
            <p className="u-eyebrow" style={{ margin: '0 0 10px' }}>Last 24h</p>
            {[['Runs', '1,284'], ['p95 latency', '380ms'], ['Guardrail blocks', '3'], ['Spend', '$18.40']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', font: 'var(--text-caption)', padding: '4px 0' }}>
                <span style={{ color: 'var(--ink-subtle)' }}>{k}</span><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>{v}</span>
              </div>
            ))}
          </div>
          <CodeBlock filename="revision 14" copyable={false} code={'guardrails: ["pii", "tone"]\nretries: 2\ntimeout: 30s'} />
        </div>
      </aside>
    </div>
  );
}
Object.assign(window, { AgentView });
