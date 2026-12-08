const { Button, Card, Input, Select, Switch, Checkbox, Radio, Dialog, Toast, Badge } = window.UmbraDesignSystem_07b315;

function SettingsView() {
  const [confirm, setConfirm] = React.useState(false);
  const [toast, setToast] = React.useState(false);
  return (
    <div style={{ flex: 1, overflow: 'auto', padding: '28px 28px 64px' }}>
      <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Card>
          <h3 className="u-card__title">Workspace</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
            <Input label="Name" defaultValue="Northwind" />
            <Input label="Slug" defaultValue="northwind" hint="Used in URLs and the API." />
            <Select label="Default model" options={['umbra-core', 'umbra-fast', 'umbra-reason']} />
          </div>
        </Card>
        <Card>
          <h3 className="u-card__title">Runtime</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
            <Switch label="Stream tokens to the client" defaultChecked />
            <Switch label="Retain traces for 30 days" defaultChecked />
            <Switch label="Block deploys when evals fail" defaultChecked />
            <Switch label="Share anonymised failures with support" />
          </div>
        </Card>
        <Card>
          <h3 className="u-card__title">Guardrails</h3>
          <p className="u-card__body" style={{ marginBottom: 16 }}>Checks run before and after every generation.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Checkbox label="PII redaction" defaultChecked />
            <Checkbox label="Tone and policy review" defaultChecked />
            <Checkbox label="Prompt-injection screen" />
          </div>
          <div style={{ display: 'flex', gap: 20, marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--hairline)' }}>
            <Radio name="onfail" label="Block the run" defaultChecked />
            <Radio name="onfail" label="Flag and continue" />
          </div>
          <div style={{ marginTop: 20 }}><Button size="sm" onClick={() => setToast(true)}>Save changes</Button></div>
        </Card>
        <Card style={{ borderColor: 'rgba(229,72,77,0.35)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h3 className="u-card__title" style={{ margin: 0 }}>Danger zone</h3><Badge tone="danger">Irreversible</Badge>
          </div>
          <p className="u-card__body" style={{ margin: '10px 0 16px' }}>Deleting the workspace removes every agent, trace and eval case.</p>
          <Button variant="danger" size="sm" icon="trash-2" onClick={() => setConfirm(true)}>Delete workspace</Button>
        </Card>
      </div>
      <Dialog open={confirm} title="Delete northwind?" description="This removes 4 agents, 128k traces and every eval case. Type the workspace slug to confirm." onClose={() => setConfirm(false)}
        footer={<><Button variant="tertiary" size="sm" onClick={() => setConfirm(false)}>Cancel</Button><Button variant="danger" size="sm" onClick={() => setConfirm(false)}>Delete forever</Button></>}>
        <div style={{ marginTop: 14 }}><Input placeholder="northwind" /></div>
      </Dialog>
      {toast ? (
        <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 80 }}>
          <Toast tone="success" title="Settings saved" description="Guardrail policy applied to 4 agents." onDismiss={() => setToast(false)} />
        </div>
      ) : null}
    </div>
  );
}
Object.assign(window, { SettingsView });
