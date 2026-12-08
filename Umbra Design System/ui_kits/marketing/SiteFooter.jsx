const { Icon } = window.UmbraDesignSystem_07b315;

const COLS = [
  ['Product', ['Agents', 'Evals', 'Traces', 'Gateway', 'Changelog']],
  ['Developers', ['Documentation', 'SDK reference', 'Status', 'Security']],
  ['Company', ['About', 'Careers', 'Customers', 'Contact sales']],
];

function SiteFooter() {
  return (
    <footer style={{ borderTop: '1px solid var(--hairline)', padding: '64px 24px', background: 'var(--canvas)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr repeat(3, 1fr)', gap: 32 }}>
        <div>
          <p style={{ font: '600 18px/1 var(--font-display)', letterSpacing: '-0.7px', margin: 0 }}>Umbra</p>
          <p style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', marginTop: 12, maxWidth: 220 }}>The agent platform for teams that ship. © 2026 Umbra Labs.</p>
        </div>
        {COLS.map(([head, items]) => (
          <div key={head}>
            <p style={{ font: 'var(--text-caption)', color: 'var(--ink-subtle)', margin: '0 0 12px' }}>{head}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {items.map(i => <a key={i} href="#" style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)' }}>{i}</a>)}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
Object.assign(window, { SiteFooter });
