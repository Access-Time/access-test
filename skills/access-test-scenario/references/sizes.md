# Browser sizes and run scope

Use a **1280 × 800 browser viewport** unless another size is specified. Select the methods, sizes, and text scale during scenario preparation; give the runner the explicit list.

| Profile | Viewport | Notes |
| --- | --- | --- |
| Laptop | 1280 × 800 | Normal text |
| Tablet | 810 × 1080 | Touch profile |
| Mobile | 393 × 659 | Touch profile |
| Large text | 1280 × 800 | 200% text |
| Mobile, large text | 393 × 659 | Touch profile, 200% text |

## Apply a profile

- **Viewport:** set the listed size before you open the start URL.
- **Touch profile:** use a browser context with touch and mobile emulation. In Playwright, use the `iPad (gen 7)` preset for Tablet and `iPhone 15` for Mobile, or set `hasTouch: true` and `isMobile: true`. Tap instead of click, and do not depend on hover. If the browser tools cannot set touch emulation, use the viewport only and record the limit.
- **200% text:** after each page load, add the style `html { font-size: 200% !important; }`, for example with `page.addStyleTag`. This sets a test condition; it is not an action under test. Text with fixed `px` sizes does not grow this way. Before you report a WCAG 1.4.4 failure at the Laptop size, check 200% browser zoom: a 640 × 400 viewport with device scale factor 2.

Ordinary requests default to pointer at the default size. Quick requests check pointer layouts and text sizes on reached screens. Full requests use the requested pointer profiles, then keyboard, the platform reader, and Voice Control where supported. Use VoiceOver on macOS or NVDA on Windows; keep unavailable methods explicit. Do not substitute another reader for one explicitly requested.

A size or layout check does not prove a complete scenario on that device. A narrow desktop reader window does not simulate a mobile screen reader. State these limits in the scenario. Keep desktop reader and Voice Control runs at the default size unless otherwise requested.
