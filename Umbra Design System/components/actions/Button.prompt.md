Use `Button` for every clickable action; radius is always 8px — never pill-round a CTA.

```jsx
<Button variant="primary" icon="arrow-right">Start building</Button>
<Button variant="secondary" size="sm">Docs</Button>
```

Variants: `primary` (indigo — at most one per section), `secondary` (charcoal + hairline, the workhorse), `tertiary` (bare, for toolbars), `inverse` (white, for section openers), `danger`. Sizes `sm|md|lg` map to 28/32/40px heights.
