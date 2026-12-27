---
name: Ian McCallum — Aero
description: A sincere Windows Vista/7 Aero desktop rebuilt with current accessibility and performance craft.
colors:
  water-fill: "#0078d7"
  water-ink: "#0067bc"
  water-deep: "#005a9e"
  water-wash: "#e8f3fc"
  sky: "#87ceeb"
  violet-fill: "#a06ed2"
  violet-bright: "#bd8ce6"
  violet-deep: "#7442a6"
  spring-fill: "#00c853"
  spring-ink: "#0b7e3d"
  spring-wash: "#e6f8ed"
  sun-fill: "#ff8c00"
  sun-ink: "#985200"
  sun-wash: "#fff2e0"
  coral-fill: "#ff6b6b"
  coral-ink: "#c22f2f"
  coral-wash: "#fdecec"
  ink: "#0a2c4d"
  ink-soft: "#35506b"
  haze: "#5c6f80"
  glass: "rgba(250, 250, 248, 0.78)"
  glass-solid: "#fafaf8"
  glass-deep: "rgba(7, 35, 62, 0.92)"
  specular: "rgba(255, 255, 255, 0.78)"
typography:
  display:
    fontFamily: "'Segoe UI Semilight', 'Segoe UI', system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 2vw, 3.35rem)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  chrome: "2px"
  button: "4px"
  content: "8px"
  overlay: "12px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.5rem"
  6: "2rem"
  7: "3rem"
  8: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.violet-fill}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "9px 18px"
  button-secondary:
    backgroundColor: "{colors.water-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "9px 18px"
  reading-surface:
    backgroundColor: "{colors.glass-solid}"
    textColor: "{colors.ink}"
---

# Design System: Ian McCallum — Aero

## Overview

**Creative North Star: "The 2009 Time Capsule"**

This is a sincere, functioning Windows Vista/7 Aero desktop, not a generic glass
landing page and not an ironic retro skin. Window chrome, taskbar, Start menu,
desktop icons, background atmosphere, focus, selection, and browser surfaces share
one light-source-driven visual world. The period optimism stays intact while current
accessibility, responsive behavior, and performance make it usable now.

The design-direction contract is the HTML comment beginning
`AERO-MIGRATION-CONTRACT` in `src/layouts/WindowPageLayout.astro`; generated-route
tests require it to survive the build.

**Key Characteristics:**

- One real desktop/window metaphor built on real web routes
- Sky, water, grass, gloss, and depth governed by one top-down light source
- Tight, hard-edged Vista chrome around softer content surfaces
- Opaque warm-white reading beds inside translucent window frames
- Concentrated violet gloss for meaningful primary actions

## Colors

Water blue is universal chrome; sky supports atmosphere; violet is reserved for
primary actions. Spring, Sun, and Coral form the success/warning/danger triad.
Neutral Ink is blue-biased so text belongs to the illuminated environment without
losing contrast.

**The Fill/Ink Rule.** Bright fills belong to surfaces and gradients. Only the
darker ink twin carries text, icon strokes, or meaningful boundaries.

**The Border-Pair Rule.** A physical edge pairs a lit top/left line with a shaded
bottom/right line; line weight alone does not create Aero depth.

## Typography

Segoe UI Semilight is the large display voice, with Segoe UI and system fallbacks.
Regular Segoe UI carries body copy and compact controls. Long-form text stays near
65–75 characters per line; sentence case and spacing establish hierarchy.

**The Semilight Floor Rule.** Semilight is used only above 16px. Smaller type uses
regular weight because fragile strokes read as broken rendering rather than polish.

Segoe UI Semilight is used when it is installed on the visitor's system, with the
documented system-sans fallback stack everywhere else. The site does not
redistribute Segoe UI.

## Layout

Every deep link renders one maximized Aero window within the usable workspace above
the 48px taskbar. Home deliberately restores the smaller personal Welcome window,
leaving the desktop visible and inviting exploration. On desktop, route anchors can
open additional requested windows that stack, focus, drag, minimize, maximize, and
close like the original site; they are never pre-rendered hidden copies. At narrow
widths the primary semantic window becomes the screen, desktop shortcuts disappear,
and content reflows into one column; there is no second mobile content tree.

**Compact screens.** "Compact" is one query, shared by CSS and
`src/scripts/viewport.ts`: up to 760px wide, or a coarse pointer under 520px tall,
so a phone gets the same layout in either orientation. There, deep routes fill
the screen edge to edge, while Home keeps the Welcome window floating on the
wallpaper, as it does on the desktop. The Welcome window has no close control on
a compact screen, because there is no desktop behind it to reveal. The titlebar
scrolls away with the page. The taskbar stays and becomes the navigation.
Layout respects the device's safe areas, and the page never scrolls sideways
at 320px.

Spacing follows the 4px scale in the frontmatter. Explorer tables contain their own
horizontal overflow rather than widening the document.

**The No-Sideways Rule.** The page itself never scrolls horizontally; wide content
scrolls inside its own bounded surface.

## Elevation & Depth

Depth is a combination of backdrop blur, an ambient blue-black shadow, and a white
specular inset. Cards use a small lift; windows use a larger lift; menus and the
lightbox occupy the deepest layer. Long-form content deliberately stops refracting
and uses the opaque reading surface.

**The Refraction Rule.** Blur and shadow increase together. A high shadow without
the corresponding refraction breaks the one-light-source model.

Focus is a separate elevation state: a blue ring plus a white outer separator that
must remain visible beyond the component's resting shadow.

## Shapes

Vista-era chrome uses the tightest two radii: titlebar controls, fields, and buttons
stay compact and mechanical. Content cards and media frames use the softer content
radius; menus and overlays may use the largest radius. The window's outer silhouette
remains square enough to read as period chrome rather than modern glassmorphism.

## Components

### Window chrome and navigation

The titlebar is a compact glossy blue band with a local 256px-source icon and native
window-control silhouette. Closing a secondary window removes it; closing a direct
route returns home; closing the Home Welcome window minimizes it. Minimize and
restore use the taskbar, and maximize toggles the comfortable reading size without
changing URL. Desktop icons, the two-column Start menu, pinned taskbar apps, social
tray, and contextual navigation are all real anchors. Desktop icon labels sit on a
dark plate, so they read over any part of the wallpaper.
Keyboard focus follows the windows: into one when it opens, to its taskbar button
when it minimizes, and back to the link that opened it when it closes.

The root route opens with one session-scoped startup ritual, "First Light": on a
water-blue sky with one off-axis lens flare, four motes in the water, violet,
spring, and sun colors spiral into the IM glass orb, and a thin glossy green bar
tracks what the Welcome window needs (fonts and the photo, not every desktop
asset). An inline head script raises it before first paint. It holds at least 1.6
seconds, leaves as soon as those are ready, and starts its 600 ms exit by 2.6
seconds at the latest; a CSS failsafe hides it at 3.6 seconds if the script never runs. On exit the orb arcs
into the taskbar, morphs into the green Start tile, and the tile gleams, so the
boot hands off to the desktop instead of covering it. It is short enough to
need no visible skip control: Escape or a tap anywhere ends it early, it can be
replayed from Start, and it is omitted under reduced motion. This is the authored focal sequence; routine desktop transitions stay
brief.

### Start search

Search covers pages, projects, and published posts. Every typed word must begin a
word in the entry, so "ai" finds AI and not "email", and "resume" finds the CV.
Results replace the menu list, grouped under small labels. The best match is lit
and marked Enter, and Enter opens it. When nothing matches, the menu says so.

### Compact taskbar and Start sheet

On compact screens the taskbar is a labeled tab bar: Start, then Home, About,
Portfolio, CV, and Contact, each an icon over a short label and at least 44px
square. The current route takes the active-item glass. A nested route lights its
section's tab. A page that lives only in Start lights the Start button. Tab labels
are never smaller than 12px. Choosing
the tab already on screen returns to the top of the page instead of reloading.
Start opens as a full-width sheet over a dim scrim that holds the page still. It
marks the current page and drops the search field, which its short page list
doesn't need. A tap on the scrim, Escape, or a return through the browser's back/forward
cache closes it.

### Touch

Hover lift and highlight apply only where a pointer can hover, so a tap never
leaves an element stuck in its hover state. Every touch control has its own
pressed state. Controls opt out of double-tap zoom so repeated taps register.
Nested routes carry Vista Explorer's round Back button, pointing at their
index: articles open with it, projects end with it. On a phone, the X on a
project also returns to Portfolio.

### Apple screens

Every raster is sharp at the 3× density of an iPhone screen. Icons come from one
256px master, served as 64px PNG and 128px and 256px WebP, so the browser picks
the smallest file that fills the device's pixels. Gallery photos reach 1600px,
and the photo viewer loads the size the screen needs. Glass surfaces carry the
`-webkit-` prefixes Safari needs before version 18. Video stays in the H.264
4:2:0 profile that iPhone hardware decodes. The page turns off phone-number
auto-linking and names itself for the Home Screen.

### About story

Ian's original About stays whole, in his own voice, behind a Vista-style round
"Read my full story" expander under the first answer on About. It is a native
`<details>`, so it works without JavaScript and is searchable in the page. A
link to `/about#story` opens it, even without JavaScript, because the id sits
inside the expander, and a "Hide my story" button at its end folds
it back to the summary. The question-led answers above and below stay short.
About reads like a feature, one section at a time in a single centered column.
Only the passions spread out: the open story's card spans the full sheet and its
passion cards sit in two columns of level rows, paired by subject and length, folding to one in a narrow window or on a
phone, with no breakpoints.
The column is 42rem with headings and text sharing one right edge. Answers sit
tight inside and open between: a hairline rule with equal air above and below
starts each section. The first paragraph under a question is the lede, a step
larger in full ink; follow-on paragraphs use ink-soft. Body text scales from 16px
on phones to 17px on wide screens.

### Buttons and fields

Primary buttons use the violet token family, a two-part glossy gradient, white text,
and a minimum 44px target. Secondary buttons use a pale water surface and Ink text.
The protected-email check uses a simple white recessed field with an explicit
label and the shared focus ring. Errors are announced in text, never color alone.
Once revealed, the address offers Copy address beside it, because many phones
have no mail app signed in.

### CV and Corporate mode

The CV is one semantic document with two skins, chosen by the Corporate mode
switch in the CV window's command bar. Aero is the default reading bed. Corporate
mode sets the same markup as a plain Letter page in the classic one-page resume
format, measured from the downloadable PDF in points and inches, on a neutral
desk. Its printout matches that PDF line for line. The switch is a glossy
water-blue track with a glass thumb and a real `role="switch"`. It appears only
when JavaScript can honor it; without it, the Aero CV and the PDF remain.

Switching keeps the reader's place: the block they were reading stays fixed
while the layout changes length, and a round trip returns exactly. The document
fades out briefly and settles back in with the window-arrival curve. Reduced
motion swaps instantly. `/cv?mode=corporate` is a shareable link, and the
visitor's last explicit choice is remembered. Print follows the visible mode.

### Home

The Welcome window answers four questions in order: who this is, what Ian is
building, what to do next, and who he is beyond the work. Photo, name, and an intro;
two project cards; then Book a call, all projects, and the CV. Those stay visible
without scrolling at 1440 by 900. On a phone, Book a call stays on the first screen
at 390 by 844, and the links the tab bar already offers drop away.

"Beyond the work" sits under a hairline on the window's own surface, never in
cards, so it stays quieter than the projects: one real photo of Ian and four short
facts, each with a small line icon on an ink tile. The facts are cuts of the full
story in `src/data/profile.ts`. "Read my story" opens About with the story unfolded.

A card's picture keeps its headline readable. From 480px wide, compact cards show
the whole picture, and two cards sit side by side as soon as both fit.

### Portfolio and project pages

Portfolio is an Explorer window with two views. Large icons is the default and the
no-JavaScript view: two lead cards, then a tile per client site. Details is the
table. The switch is a pair of real radio buttons handled in CSS. Phones get
picture rows and no switch. Archived projects never get a card. They are one small
link under the list, and nothing else in the site's own navigation points to them.

A project link inside a desktop window opens as its own window over the one you
were in. Every project page has the same order: logo, name, one line, and the way
to the live thing; then the work beside proof; then the article; then All projects
and the next project. Proof is a client's own words with their face, or an award
with its real logo. A short quote is an exact cut of the full testimonial, marked
with ellipses. Facts with nothing to say are left out, not filled. Partners and
teams appear with their real logos. On phones, client work is shown on a phone.

### Approval demo

The Beat the Clock page lets a visitor try the approval step in a period permission
prompt. It is labeled a demo, sends nothing, and stores nothing. Amber asks, green
approves, blue holds, and each state also changes its icon and words. Focus follows
the buttons as they change. Without JavaScript it is not shown.

### Cards, Explorer, and media

Cards use a restrained glass wash, paired edge treatment, and low ambient lift.
Explorer rows optimize scanning rather than imitate every file-manager control.
Gallery items are real buttons with a focus-managed dialog. The viewer sits
above all chrome. It shows the photo's description and position, steps with
buttons, arrow keys, or a swipe that follows the finger, and keeps focus inside
itself. On compact screens the step buttons move beneath the photo, within thumb
reach.

Project demos appear on desktop and play on their own: muted, looping, and inline, with no play button
standing between the visitor and the work. They play only while on screen and
pause when scrolled away, when the tab is hidden, or when their window is
minimized. A small glass toggle in the corner pauses them, because moving content
longer than five seconds must be stoppable. Reduced motion, data saving, and
iPhone Low Power Mode keep the poster, which is the video's own first frame, and
the toggle offers Play. Without JavaScript the native controls remain. Demos are
H.264 4:2:0 MP4 with faststart, encoded as small as they can be without a visible
quality loss.

### Motion

Boot exit, hover lift, Start reveal, and window state changes are brief,
interruptible feedback. Reduced motion collapses transitions, removes ambient
video, and holds project demos on their poster. The background also honors data-saving preferences and pauses with the tab.

## Do's and Don'ts

### Do

- **Do** extend the shared Astro shell, tokens, and canonical content schemas.
- **Do** preserve direct links, Back/Forward, keyboard, print, and reduced-motion
  states as part of the design.
- **Do** use right-sized local media with embedded origin or generation metadata.
- **Do** lead with Patchwork, then Beat the Clock, everywhere projects are listed.

### Don't

- **Don't** introduce a client router, hidden full-page copies, or a second mobile
  shell.
- **Don't** replace the established world with generic modern glassmorphism.
- **Don't** add icon libraries, emoji, project media with audio or without a pause control, or remote font/CDN
  dependencies.
- **Don't** place long-form type directly over moving or translucent imagery.
