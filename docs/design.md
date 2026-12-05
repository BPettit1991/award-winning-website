# Rainbow Connections landing page: design

One idea runs the whole page: **things arrive in full colour**. The 3D rainbow rises grey and takes on colour as the page loads, the team photo goes from greyscale to colour as you scroll, and the manifesto lights up word by word. It is the brand line, "We see you in full colour", turned into behaviour.

## What each reference contributed

| Reference | What was taken | Where it shows up |
| --- | --- | --- |
| Rémy Godet, Hervé | Narrow text rail on the left, one big rounded stage on the right holding tactile 3D motion on a pale studio backdrop | Hero |
| Arc (arcmarumo.com) | Cards on a 3D curve in a dark room, arrow-key navigation, a counter, small readouts in the corners of the frame | Supports carousel, corner readouts |
| Coquette macOS desktop | A desktop you can touch: loose items you drag around, and a dock that is always there | Team photo desk, quick-action dock |
| Softlife community template | Giant display type, a manifesto that reveals as you scroll, arch shapes in soft colour, FAQ, oversized wordmark footer | Manifesto, affirming care arches, FAQ, footer |

## Tokens

| Role | Value | Notes |
| --- | --- | --- |
| Studio (page) | `#F4F0F6` | Matches the white studio backdrop of your photography, so photos sit in the page |
| Ink (text) | `#2A1230` | Deep plum, 15:1 on studio |
| Plum (brand) | `#632565` | From the logo outline. Buttons, manifesto, contact |
| Night | `#100B17` | Your current site background. Used for the supports room and footer |
| Rainbow | `#F06C90` `#F0B454` `#FCE460` `#C0D8A8` `#A8CCF0` `#CC78B4` | Sampled from the logo lettering. Fills only, always with ink text on top |

Type keeps your existing families: Poppins 800 for display (tight, large), Hanken Grotesk for reading, JetBrains Mono for NDIS codes and readouts. All three are self-hosted, so no call to Google Fonts.

## Wireframe

```
+--------------------------------------------------------------+
| Easy Read strip                                              |
| logo        Supports  Affirming care  Team  ...  [Get support]|
+----------------------------+---------------------------------+
| We see you                 |                                 |
| in full colour.            |      3D rainbow + balloons      |
| lede                       |      (or the hero film)         |
| [Start a conversation] [..]|                                 |
| who / where / run by       |                                 |
+----------------------------+---------------------------------+
| PLUM   Why we exist                                          |
|        Most people spend years being asked to shrink ...     |
+--------------------------------------------------------------+
|                  This is us.                                 |
|            [ team photo, grey -> colour ]                    |
+--------------------------------------------------------------+
| NIGHT  What we can do together.                              |
|     /card/   [  CARD  ]   \card\      <- 3D curve            |
|        [Previous]  2 of 5  [Next]                            |
+--------------------------------------------------------------+
| We treat neurodivergent traits as glimmers ...               |
|   ( arch )      ( photo arch )      ( arch )                 |
+--------------------------------------------------------------+
| The people who answer the phone.                             |
|   [ desk with loose photo prints you can drag ]              |
| In their words.   quote | quote                              |
+--------------------------------------------------------------+
| Straight answers,     | question                           + |
| no jargon.            | question                           + |
+--------------------------------------------------------------+
| PLUM  Come as you are. Stay in colour.   | call / email / hrs|
+--------------------------------------------------------------+
| NIGHT Acknowledgement of Country, links, badges              |
|       Rainbow Connections  (wordmark in rainbow)             |
+--------------------------------------------------------------+
        ( Call | Get support | Easy Read | Pause motion )  <- dock
```

## Scroll and 3D behaviour

| Section | What reacts | Driven by | With motion off |
| --- | --- | --- | --- |
| Hero | Six clay arcs rise one by one and take on colour (2.4s, once). On scroll the hero pins and the arcs fan out in depth while the camera lifts and balloons float up. The whole rig leans toward the pointer. | three.js, scroll progress, pointer | One still frame of the finished rainbow. No pin. |
| Manifesto | Words go from faint to solid in reading order. The last sentence is set in the six rainbow tints. | GSAP ScrollTrigger scrub | All words solid |
| This is us | Section pins. A circle of colour grows from the pointer position until the whole photo is in colour. | ScrollTrigger scrub, pointer | Photo shown in colour |
| Supports | Cards sit on a curve: each one turns, tilts, drops and dims by its distance from centre. | Native horizontal scroll with snap | Flat row, still scrollable |
| Affirming care | Three arches travel at different speeds and settle into line. | ScrollTrigger scrub | Static |
| Team desk | Prints start as one stack and deal out to their places. Then you can drag them. | ScrollTrigger scrub, pointer drag | Laid out, still draggable |

Motion is used where it carries meaning (colour arriving) or answers a person's action. There are no fade-ups on every section.

## Accessibility decisions

This audience includes people with vestibular, sensory and cognitive disabilities, so these are part of the design, not extras:

- **Pause motion** is in the dock on every screen, and the page honours the system reduced-motion setting from the first frame. Both give a complete, readable page.
- No scroll hijacking. The carousel is a native scroller, so touch, trackpad, arrow keys and screen readers all work.
- Everything decorative (canvas, colour overlay, wordmark) is hidden from assistive tech. Every photo has real alt text.
- The page works with JavaScript off: all content is in the prerendered HTML.
- Focus rings are two-tone (yellow on ink) so they show on every background.
- Body text is 18px. Text colour pairs were chosen to meet WCAG AA (not yet run through an automated audit). Rainbow colours never carry text on their own.
- The Easy Read link is the first thing on the page and also lives in the dock.

## Files

| Path | What it is |
| --- | --- |
| `src/content.js` | All copy, links, FAQ and structured data. Edit words here. |
| `src/components/RainbowStage.jsx` | The 3D hero, with SVG fallback and the video slot |
| `src/components/*` | One file per section |
| `src/lib/motion.jsx` | The motion preference (system setting plus the Pause button) |
| `src/index.css` | Tokens and all styles |
| `scripts/prerender.mjs` | Writes the static HTML at build time |
| `docs/hero-video-prompt.md` | Prompt and export settings for the hero film |
| `docs/seo-aeo-traffic.md` | Search, AI answer and traffic plan |

## Needs a human decision

- New copy I wrote that is not on your current site: "This is us.", "Straight answers, no jargon." (adapted from yours), the supports intro line, the team intro line, and the label "A participant" on the second testimonial. Please check them.
- The nav links to sections on this page. Your other pages (About, Pricing, Careers) are linked from the footer.
- Cookie settings from the current site are not rebuilt here.
- `team-full.jpg` is 976px wide. A larger original would look sharper in the colour reveal on big screens.
