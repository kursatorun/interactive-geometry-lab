# Interactive Geometry Lab

A static, browser-based learning application for first-year Computer Science students studying analytical geometry. The lessons connect coordinate geometry, lines, circles, conic sections, and vectors through worked examples, interactive SVG graphs, and a randomized quiz.

**Live site:** [kursatorun.github.io/interactive-geometry-lab](https://kursatorun.github.io/interactive-geometry-lab/)

## Learning objectives

After using the lab, students should be able to:

- Locate points on a Cartesian plane, identify quadrants, and calculate distance and midpoint.
- Find a line's slope and equation, distinguish vertical lines, and reason about parallel, perpendicular, and intersecting lines.
- Write a circle equation and compare a point's distance from its center with its radius.
- Recognize the standard equations and parameters of parabolas, ellipses, and hyperbolas.
- Calculate vector magnitude, sum, difference, dot product, and angle when defined.
- Use interactive models to connect parameter changes with changes in equations and graphs.

## Features

- Five connected lessons with plain-language theory, formulas, worked examples, calculation steps, and reset controls.
- An animated mathematical hero with a coordinate grid, curves, vector paths, a rotating wireframe, a subtle pointer-responsive parallax effect, and translated play/pause controls.
- Interactive coordinate-plane points, with mouse/touch pointer handling, keyboard arrow movement, optional snapping, zoom, pan, and reset view.
- 24 accessible parameter sliders with live value readouts; changes update the equations, calculations, and SVG plots immediately. Conic controls keep ellipse and hyperbola semi-axes positive.
- Adjustable line, circle, conic, and vector parameters with live calculations and SVG visualizations.
- English, Polish, and Turkish interface text; English is the default, and the selected language is saved locally. Dark and light themes are available.
- A 50-question bank (ten per topic), randomized mixed or topic-specific quizzes, balanced easy/medium/hard levels, shuffled answer choices, step-by-step feedback, final and topic scores, incorrect-answer review/retry, and local progress storage.
- Responsive layout, labelled sliders, keyboard controls and focus styles, live announcements, and reduced-motion support. The hero animation can also be paused or resumed.
- No framework, package installation, backend, account, or paid API.

## Mathematical models

### Coordinates

For \(A(x_1,y_1)\) and \(B(x_2,y_2)\):

\[
d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2},\qquad
M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)
\]

The signs of \(x\) and \(y\) identify the four quadrants; points on an axis or at the origin are labelled separately. Identical points have distance zero.

### Lines

\[
m=\frac{y_2-y_1}{x_2-x_1},\qquad y=mx+b,\qquad x=c\text{ (vertical line)}
\]

The slope of a vertical line is undefined. Distinct non-vertical lines are parallel when their slopes match, and perpendicular when their slope product is \(-1\). The intersection is found by solving the two equations. Coincident lines have infinitely many common points; parallel distinct lines have no intersection.

### Circles

\[
(x-h)^2+(y-k)^2=r^2,\qquad A=\pi r^2,\qquad C=2\pi r
\]

The center is \((h,k)\) and \(r\geq0\). The lab classifies a test point by comparing its distance to the center with \(r\). At \(r=0\), the circle is a single point.

### Conic sections

\[
\begin{aligned}
\text{Parabola: }&y=a(x-h)^2+k,\quad a\ne0\\
\text{Ellipse: }&\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1,\quad a,b>0\\
\text{Horizontal hyperbola: }&\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1,\quad a,b>0\\
\text{Vertical hyperbola: }&\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1,\quad a,b>0
\end{aligned}
\]

The parabola coefficient can be negative, producing a downward opening. The graph is clipped to its displayed coordinate window.

### Vectors

For \(A=(a_x,a_y)\) and \(B=(b_x,b_y)\):

\[
|A|=\sqrt{a_x^2+a_y^2},\quad
A\pm B=(a_x\pm b_x,a_y\pm b_y),\quad
A\cdot B=a_xb_x+a_yb_y
\]

\[
\theta=\cos^{-1}\left(\frac{A\cdot B}{|A||B|}\right)
\]

The angle is undefined if either vector has zero magnitude.

## Run locally

No build step or dependencies are required. Open `index.html` in a current browser. Run the standalone calculation checks with [`tests/math-tests.html`](tests/math-tests.html) and quiz-bank checks with [`tests/quiz-tests.html`](tests/quiz-tests.html).

The project uses relative asset paths and is compatible with GitHub Pages publishing from the repository root. Deployment is handled by the repository's Pages workflow.

## Design and implementation decisions

- The new sidebar and lesson layout separates explanations, formulas, controls, and graph output while keeping one consistent visual system.
- CSS custom properties support both themes; system font fallbacks keep the interface usable if optional web fonts are unavailable.
- SVG plots use matching horizontal and vertical units where geometry is represented, avoiding distorted circles and curves.
- Polish uses decimal commas and semicolons to separate coordinates when decimal commas could otherwise be ambiguous.
- Pure calculation helpers live in `math.js`; `script.js` handles input, rendering, translations, and quiz state.
- Quiz history and settings are stored only in the current browser with `localStorage`; no account or external database is used.
- Input bounds keep calculations finite and the interactive coordinate view responsive. Invalid and empty inputs clear affected calculations instead of showing stale results.

## Verification

The standalone math page reported **24 passed, 0 failed**; the quiz, localization, and slider checks reported **24 passed, 0 failed** in the integrated browser. The current checks include every slider's accessible label and readout, live coordinate/line/circle/conic/vector calculations, reset behavior, and translated animation controls. Responsive widths from 320 to 1440 CSS pixels had no horizontal overflow, reduced-motion mode disabled hero animation, and the observed browser error list was empty. GitHub Pages deployed commit `c950141` successfully; the live math and quiz test pages each reported 24 passed and 0 failed. Detailed local and deployed outcomes are in [`TESTING.md`](TESTING.md).

## Known limitations and review needed

- Touch input was not tested on a physical touchscreen, and full assistive-technology testing remains outstanding.
- Pan, zoom buttons, wheel zoom, and reset view were exercised with mouse input; physical touchscreen behavior was not tested.
- Large circles or conics can be clipped by the fixed graph window; this is intentional and the controls communicate the visible range.
- Browser storage can be disabled or cleared by the user; progress then cannot persist.
- The Polish translations were AI-generated and should be reviewed by a Polish-speaking student or instructor before academic submission.
- Touch input on a physical phone/tablet, assistive-technology use, and full keyboard-only traversal remain unverified. Review the site, references, and course requirements before submitting the university assignment.

## References

- OpenStax, [Precalculus 2e](https://openstax.org/details/books/precalculus-2e), analytic geometry chapters.
- Wolfram MathWorld, [Distance](https://mathworld.wolfram.com/Distance.html).
- Wolfram MathWorld, [Slope](https://mathworld.wolfram.com/Slope.html).
- Wolfram MathWorld, [Circle](https://mathworld.wolfram.com/Circle.html).
- Wolfram MathWorld, [Conic Section](https://mathworld.wolfram.com/ConicSection.html).
- OpenStax, [Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3), vectors and the dot product.
