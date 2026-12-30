# Portfolio feature review

The public home page had profile links in the header, two project cards and a mail link. Skills appeared only as stack tags. Each case study had one static screenshot. Both GitHub repositories were public with no website URL in their repository metadata.

## Decisions and acceptance checks

- Make the first screen explain what Rohit builds. A visitor should reach projects, skills, background or contact directly from any page. [Brittany Chiang’s portfolio](https://brittanychiang.com/) combines a brief introduction with links to work. [Lee Robinson’s site](https://leerob.com/) presents a compact bio with links to detailed work.
- Show skills through specific project decisions. Each skills row links to the implementation story. Each case study has two original repository captures, a full-size view, a test report and a link to the next project. [GitHub’s hiring guidance](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) recommends making examples easy to evaluate quickly.
- Keep keyboard navigation predictable. Test the [skip link](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html), account for the [sticky header](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) and verify Escape and focus return in the [modal viewer](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- Keep the email address and mail link visible. Announce [copy feedback](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) and provide a manual fallback when [clipboard access](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) fails.
- Load the visible case study preview eagerly. Keep below-the-fold home images lazy and load the second screenshot on selection. See [image loading guidance](https://web.dev/articles/browser-level-image-lazy-loading).

## Evidence boundaries

The [ResumeLens report](https://github.com/rohitraj-tech/ResumeLens-ai/blob/main/docs/LOAD_TEST_RESULTS.md) used a mock provider. The [SketchBoard report](https://github.com/rohitraj-tech/SketchBoard/blob/master/docs/TESTING.md#collaboration-load-test) used simulated clients on one machine. Both are historical local results. No production throughput claims or live demo URLs were added.

The education line includes the subject and institution only. Internship details and degree dates await confirmation. The resume stays private.

## Local verification

Lint, strict type checking, production build and all eight Playwright tests passed in Chrome. The home page and both case studies had no horizontal document overflow at widths of 360, 390, 768, 1024, 1440 and 1920 CSS pixels. Copy success and denial used a stub to preserve the system clipboard.

One local cold navigation per width recorded zero layout shift before interaction at 360 and 1440 pixels. Chrome reported 194,623 and 201,619 encoded bytes respectively for JavaScript resources through initial settling. These are spot checks, not field metrics.
