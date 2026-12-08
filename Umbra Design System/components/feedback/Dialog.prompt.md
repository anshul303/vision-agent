Blocking task or confirmation. Footer holds one primary and one secondary button, right-aligned.

```jsx
<Dialog open={open} title="Deploy agent" description="This promotes revision 14 to production."
  footer={<><Button variant="tertiary" onClick={close}>Cancel</Button><Button>Deploy</Button></>}
  onClose={close} />
```
