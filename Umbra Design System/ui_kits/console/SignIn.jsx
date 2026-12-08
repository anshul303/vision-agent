const { Button, Card, Input, Icon } = window.UmbraDesignSystem_07b315;

function SignIn({ onSignIn }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -200, left: '50%', width: 700, height: 420, transform: 'translateX(-50%)', background: 'radial-gradient(closest-side, rgba(110,92,246,0.22), transparent 70%)', filter: 'blur(40px)' }} />
      <div style={{ width: 360, position: 'relative' }}>
        <p style={{ font: '600 22px/1 var(--font-display)', letterSpacing: '-0.9px', textAlign: 'center', margin: '0 0 8px' }}>Umbra</p>
        <p style={{ font: 'var(--text-body-sm)', color: 'var(--ink-subtle)', textAlign: 'center', margin: '0 0 24px' }}>Sign in to your workspace</p>
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Button variant="secondary" icon="building-2" block>Continue with SSO</Button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--ink-tertiary)', font: 'var(--text-caption)' }}>
              <span style={{ flex: 1, height: 1, background: 'var(--hairline)' }} />or<span style={{ flex: 1, height: 1, background: 'var(--hairline)' }} />
            </div>
            <Input label="Work email" placeholder="you@acme.com" defaultValue="ada@northwind.dev" />
            <Input label="Password" type="password" defaultValue="············" />
            <Button block onClick={onSignIn} iconEnd="arrow-right">Sign in</Button>
          </div>
        </Card>
        <p style={{ font: 'var(--text-caption)', color: 'var(--ink-tertiary)', textAlign: 'center', marginTop: 16 }}>No account? <a href="#" style={{ color: 'var(--accent-hover)' }}>Create a workspace</a></p>
      </div>
    </div>
  );
}
Object.assign(window, { SignIn });
