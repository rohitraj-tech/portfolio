# Portfolio performance

Measured 27 December 2026 against commit `53562df` and the optimized production build. Both ran locally with Next.js 16.5.3, Node 24.13.1 and headless Chrome 159.0.8154.113 on Windows. These are lab results, not field data.

## Lighthouse

Lighthouse 13.9.1, mobile defaults, simulated throttling, three cold navigations to `/` per build. Values are medians with ranges in parentheses. Times are rounded to milliseconds.

| Metric | Before | After |
| --- | ---: | ---: |
| Performance score | 99 (76–100) | 100 (98–100) |
| First Contentful Paint | 770 (765–801) | 763 (762–1,939) |
| Largest Contentful Paint | 770 (765–801) | 763 (762–1,939) |
| Total Blocking Time | 118 (31–1,158) | 40 (39–66) |
| Speed Index | 979 (921–2,555) | 930 (906–1,939) |
| Main-thread work | 1,962 (1,609–3,374) | 1,537 (1,361–1,602) |
| Cumulative Layout Shift | 0 | 0 |
| Total transfer, bytes | 277,016 | 258,779 |

The median transfer fell 6.6%. Timing varied substantially. The slowest optimized paint took 1.94 seconds, so the small median paint change is inconclusive.

## Browser profile

One fresh Chrome context per condition, cache disabled. Resource Timing sums encoded JavaScript bodies 2.2 seconds after home navigation, including dynamic chunks and any prefetches. Desktop used 1440 × 900 at 1×. Mobile used 390 × 844 at 3× with touch. The limited profile exposed two logical processors. Reduced motion used the browser media preference.

| JavaScript bytes | Before | After | Change |
| --- | ---: | ---: | ---: |
| Desktop | 200,248 | 200,329 | +81 |
| Mobile | 206,713 | 193,333 | −13,380 |
| Limited device | 200,248 | 148,978 | −51,270 |
| Reduced motion | 200,248 | 148,978 | −51,270 |

The motion hook loads GSAP and ScrollTrigger only when eligible. Lenis loads on fine-pointer desktops. The ticker subscribes during wheel smoothing and removes its callback when scrolling settles. Project links fetch case studies on demand. The mobile profile avoided 3,211 bytes of background fetches. Opening a case study can now require a network round trip.

The existing 23,588-byte Manrope font and lazy WebP screenshots were already compact. Preview sizes now account for mobile gutters. The two images still transferred 16,860 bytes on desktop and 42,246 on mobile at the tested widths. The image optimizer selected the same size buckets.

## Scrolling and cleanup

Chrome DevTools Protocol measured script time over 1.5 seconds at rest and during twelve 90-pixel wheel inputs spaced 55 ms apart, followed by 850 ms settling time. Desktop idle script time fell from 17.2 to 8.6 ms. Desktop scroll script time went from 116.7 to 101.6 ms and mobile from 30.0 to 33.7 ms. One run per profile is insufficient to establish a consistent scroll-speed improvement.

Chrome verified wheel restart after idle, magnetic buttons, keyboard navigation, both case studies, resizing and preference changes. Active ScrollTriggers returned to five on home after each round trip, dropped to two at mobile width and reached zero with reduced motion. No browser errors surfaced.

After 2, 6 and 12 case-study round trips, forced garbage collection left 5.15, 5.59 and 5.89 MB of JavaScript heap with motion enabled and 4.30, 4.71 and 4.82 MB with reduced motion. DOM node and listener counts stayed constant within each profile. Both profiles retained more heap over time. This short test does not establish a leak or identify the retained objects.

The remaining JavaScript cost is concentrated in framework and hydration code. Motion-enabled desktops still load the full animation runtime. No dependency changes were needed.
