# Interactive Geometry Lab

A responsive, browser-based learning space for university students building intuition in analytical geometry. The lessons connect coordinate distance, straight-line equations, and circles through short explanations, worked examples, interactive coordinate planes, and a ten-question quiz.

## Learning objectives

After working through the lab, students should be able to:

- Calculate the distance between two points and explain the result with the Pythagorean theorem.
- Interpret slope and y-intercept in slope-intercept form, and recognize that vertical lines have undefined slope.
- Identify a circle's center and radius from its standard equation and calculate its area and circumference.
- Use coordinate changes to predict how a point, line, or circle will move on a graph.

## Mathematical formulas

### Distance between two points

For points \(A(x_1,y_1)\) and \(B(x_2,y_2)\):

\[
d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
\]

Example: from \((-3,1)\) to \((4,5)\), \(d=\sqrt{7^2+4^2}=\sqrt{65}\approx8.06\). Identical points have distance zero.

### Straight lines

Slope-intercept form is \(y=mx+b\), where \(m\) is slope and \(b\) is the y-intercept. For two points, \(m=(y_2-y_1)/(x_2-x_1)\), provided \(x_2\ne x_1\). If the x-coordinates are equal, the line is vertical, has undefined slope, and is written \(x=c\).

### Circles

The standard equation for center \((h,k)\) and radius \(r\) is:

\[
(x-h)^2+(y-k)^2=r^2
\]

The area is \(A=\pi r^2\); circumference is \(C=2\pi r\). A zero radius is treated as a degenerate circle consisting of its center point.

## Run locally

No package installation, build step, or server is required.

1. Download or clone this repository.
2. Open `index.html` in a current desktop or mobile browser.
3. Use the number inputs to change the graph parameters. Use each visualization's **Reset** button to restore its starting values.

The project uses relative asset paths and plain HTML, CSS, and JavaScript, so it can also be hosted directly with GitHub Pages:

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages**.
3. Select the deployment branch and the repository root (`/`) as the source, then save.
4. Open the published Pages URL after the deployment completes.

## Design and implementation

- A dark, high-contrast interface separates explanations, formulas, controls, and graph output into focused panels. Lime, cyan, and violet identify points, lines, and circles.
- Responsive layouts adapt the navigation, lesson cards, controls, and quiz for narrower screens. Keyboard focus indicators, semantic landmarks, labelled inputs, live result announcements, and reduced-motion support are included.
- Coordinate plots are SVG and use the same scale on both axes to preserve geometric shape. They redraw from the current input values without a framework or external plotting library.
- Inputs are bounded to the visible coordinate window (−10 to 10); circle radius also permits zero. Invalid or empty values are announced rather than used in calculations.
- Google Fonts are an optional enhancement; system font fallbacks keep the interface usable if the font service is unavailable.
- Quiz answers are scored in the browser session. Each answer reveals the correct choice and a short explanation; the quiz can be restarted.

## Test cases

These are manual browser checks with expected outcomes; they are not an automated test suite.

| Area | Input/action | Expected result |
|---|---|---|
| Distance | Initial points A(−3, 1), B(4, 5) | Distance displays about 8.06; graph and coordinate labels match. |
| Distance | A(0, 0), B(3, 4) | Distance displays 5. |
| Distance | Set A and B to the same coordinates | Distance displays 0 and a zero-distance notice appears. |
| Distance | Enter a coordinate outside [−10, 10] or clear a coordinate | A validation message appears; no stale graph segment/result is presented. |
| Distance reset | Change coordinates, then choose **Reset** | A(−3, 1), B(4, 5) and the initial result return. |
| Line | Set slope to 0 and intercept to 2 | A horizontal line at y = 2 and equation y = 2 are shown. |
| Line | Enable **Use a vertical line** at x = 2 | A vertical line x = 2 is shown; slope is reported as undefined and no y-intercept is reported. |
| Line | Enter slope/intercept outside [−10, 10] or clear an enabled input | Validation is shown and the invalid line is hidden. |
| Line reset | Change the line and choose **Reset** | The default y = x + 1 is restored. |
| Circle | Set center (2, 1), radius 4 | Equation is (x − 2)² + (y − 1)² = 16; area ≈ 50.27 and circumference ≈ 25.13. |
| Circle | Set center (0, 0), radius 0 | A point is drawn, equation is x² + y² = 0, and area/circumference are zero with an explanatory notice. |
| Circle | Enter radius below 0, above 10, or clear a coordinate | Validation is shown and invalid results are cleared. |
| Circle reset | Change center/radius, then choose **Reset** | Center (2, 1), radius 4 and corresponding calculations return. |
| Quiz | Choose an incorrect answer | The correct option, explanatory feedback, score, and progress update. |
| Quiz | Answer all 10 questions and choose **Try again** | A final score is shown; the quiz restarts at question 1 with score 0. |
| Layout/accessibility | Resize to a narrow viewport and navigate using Tab | Content reflows without horizontal overflow; controls have visible keyboard focus. |

## References

- OpenStax, *Precalculus 2e*—reference text for functions and analytic geometry: <https://openstax.org/details/books/precalculus-2e>
- Wolfram MathWorld, “Distance”—coordinate distance: <https://mathworld.wolfram.com/Distance.html>
- Wolfram MathWorld, “Slope”—slope of a line: <https://mathworld.wolfram.com/Slope.html>
- Wolfram MathWorld, “Circle”: <https://mathworld.wolfram.com/Circle.html>
