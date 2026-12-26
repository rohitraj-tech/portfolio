# Production readiness audit

27 December 2026. Local Next.js 16.5.3 production builds, Node 24.13.1, Playwright 1.66.1 and installed Chrome on Windows. The audit covered the home page, both case studies and their public assets.

## Verification

| Check | Result |
| --- | --- |
| ESLint and strict TypeScript | Passed |
| Production build | Passed with and without SITE_URL |
| Playwright | 5 of 5 passed in each configuration |
| npm audit | Zero reported vulnerabilities, including development dependencies |
| External links | HTTP 200 for both profiles and both GitHub repositories |

The first browser run caught a missing favicon. Adding the existing amber navigation mark as a favicon resolved the 404. The final runs detected no console errors, hydration warnings, uncaught exceptions or failing browser responses. An unknown project returned the expected 404.

Playwright exercised project and anchor navigation, keyboard activation, mobile menu dismissal, focus restoration, reduced motion and six viewport widths from 360 to 1920 pixels. The resume download matched the local PDF byte for byte. All three pages had one main landmark, one navigation landmark and one primary heading. The project images loaded with descriptive alt text.

## Security

A pattern scan of tracked source and generated browser assets found no matching private keys or common provider tokens. This was a limited scan of the current tree. All external links use HTTPS and open in the current tab. HTTP checks confirmed reachability at the time of testing.

The production server disables its framework identifier and sets a content security policy, framing protection, MIME sniffing protection, referrer policy and camera, microphone and location restrictions. HSTS is configured when SITE_URL is set for production. The policy allows inline scripts and styles for static Next.js hydration and animation. This limits its protection against script injection. Production excludes unsafe evaluation.

## Search and sharing

The three pages have distinct titles, descriptions and Open Graph metadata. The home page publishes Person JSON-LD using the name, role and profile links from the portfolio. The social card rendered as PNG.

The reserved test origin `https://portfolio.example` produced matching canonical and Open Graph URLs, three sitemap locations and a robots sitemap reference. The final build used no test origin. No verified public deployment address was available. Set `SITE_URL` to the actual HTTPS origin before building to publish those URLs and the social image reference. Until then the sitemap is empty and robots.txt allows crawling without advertising it.

The earlier download test has been replaced with a privacy check. The current portfolio shows “Resume Coming Soon” and the former PDF URL must return 404. Keep the PDF outside the public directory. Public hosting and its response headers remain unverified.
