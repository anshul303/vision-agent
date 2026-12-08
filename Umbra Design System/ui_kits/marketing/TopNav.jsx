const { Button, Icon } = window.UmbraDesignSystem_07b315;

function TopNav({ route, go }) {
  const links = [['home', 'Product'], ['pricing', 'Pricing'], ['changelog', 'Changelog']];
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 20, height: 56, borderBottom: '1px solid var(--hairline)', background: 'rgba(8,9,10,0.72)', backdropFilter: 'blur(12px)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 24px', height: '100%', display: 'flex', alignItems: 'center', gap: 32 }}>
        <a href="#" onClick={e => { e.preventDefault(); go('home'); }} style={{ font: '600 18px/1 var(--font-display)', letterSpacing: '-0.7px', color: 'var(--ink)' }}>Umbra</a>
        <nav style={{ display: 'flex', gap: 4, flex: 1 }}>
          {links.map(([r, l]) => (
            <a key={r} href="#" onClick={e => { e.preventDefault(); go(r); }}
              style={{ font: 'var(--text-body-sm)', padding: '6px 10px', borderRadius: 'var(--radius-md)', color: route === r ? 'var(--ink)' : 'var(--ink-subtle)' }}>{l}</a>
          ))}
          <a href="#" style={{ font: 'var(--text-body-sm)', padding: '6px 10px', color: 'var(--ink-subtle)' }}>Docs</a>
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <a href="#" style={{ font: 'var(--text-body-sm)', color: 'var(--ink-subtle)' }}>Sign in</a>
          <Button size="sm" iconEnd="arrow-right">Get started</Button>
        </div>
      </div>
    </header>
  );
}
Object.assign(window, { TopNav });
