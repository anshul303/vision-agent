# Umbra — marketing site kit

Dark-canvas marketing surface for the Umbra platform. Three routes, click-through via the top nav:

- **Home** (`HomePage.jsx`) — hero with ambient indigo wash, product capture panel, logo strip, feature grid, SDK band, testimonial, CTA band.
- **Pricing** (`PricingPage.jsx`) — billing-cycle pill tabs, 3-up tier grid with the middle tier lifted to surface-2, comparison rows.
- **Changelog** (`ChangelogPage.jsx`) — dated rows on canvas separated by hairlines.

Shared chrome lives in `TopNav.jsx` and `SiteFooter.jsx`. `ProductCapture.jsx` is the in-page recreation of the console UI used as the "product screenshot" protagonist.

All chrome composes the published primitives (`Button`, `Card`, `Badge`, `Tag`, `Tabs`, `Input`, `CodeBlock`, `Icon`) from `_ds_bundle.js`.
