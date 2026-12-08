# Umbra — console app kit

The product surface: a dark, dense workspace. Click-through flow:

1. **Sign in** (`SignIn.jsx`) — centred card on canvas, SSO + email.
2. **Shell** (`AppShell.jsx`) — 224px sidebar (workspace switcher, nav, agent list), 48px topbar with underline tabs.
3. **Agent view** (`AgentView.jsx`) — thread transcript with a streaming reply, composer with model select and guardrail chips. Sending a message appends a canned reply.
4. **Traces** (`TracesView.jsx`) — run table with status badges, a selectable row, and a span waterfall.
5. **Settings** (`SettingsView.jsx`) — form primitives, switches, danger zone with a confirm `Dialog` and a success `Toast`.

All chrome composes the published primitives from `_ds_bundle.js`; nothing is re-implemented locally.
