# Testing record

This document records checks actually run against the local files in the integrated browser. It does not claim physical-device testing or testing on every browser. GitHub Pages deployment is verified separately through the repository workflow.

## Automated mathematical checks

Opened `tests/math-tests.html`, which loads `math.js` directly and runs the local assertion page.

| Result | Actual |
|---|---|
| Passed | 24 |
| Failed | 0 |

The 24 assertions cover distance and identical points, midpoint, quadrants and axes, slope and vertical/identical-point lines, parallel/coincident/perpendicular cases and intersections, circle metrics and point classification including radius zero, invalid circle/conic parameters, downward-opening parabolas, ellipse/hyperbola boundary points, vector operations and angles, zero vectors, and non-finite inputs.

## Automated quiz-bank checks

Opened `tests/quiz-tests.html`, which loads the app in a local iframe and checks the production quiz data and randomization helpers.

| Result | Actual |
|---|---|
| Passed | 17 |
| Failed | 0 |

The preceding v2.0 audit reported 12 passing checks. After adding Polish, the current quiz/localization page reported **17 passed, 0 failed**. Assertions verify 50 unique IDs and prompts in all three languages, ten questions per topic, the 3/4/3 easy/medium/hard split, non-empty prompts and explanations, four distinct options and a valid answer index in each locale, complete Polish interface-key coverage, answer-index alignment after shuffling, language persistence, active-quiz progress preservation while switching languages, and Polish question-count forms. They also check Polish diacritics and Turkish/Polish step formatting. The mathematical answers and distractors were reviewed manually for each question; this content review is not a machine proof.

## Browser checks

| Check | Expected | Actual |
|---|---|---|
| Application load and structure | Five lesson sections load, element IDs are unique, controls have labels | Five modules and the overview/quiz were present; IDs were unique; all 26 inputs had labels. |
| Final structure and navigation audit | All in-page links resolve; controls are labelled; active navigation follows selection | No duplicate IDs, missing anchor targets, or unlabelled controls; all seven navigation targets updated the URL and active state. |
| Coordinate distance | A(−3, 1) to B(4, 5) displays about 8.06 | Displayed 8.06 on initial load. |
| Identical points | Distance is zero and the special case is explained | Displayed 0 and the identical-point notice. |
| Invalid/empty coordinate | Show validation and do not display stale calculations | Clearing x₁ showed a validation message and replaced the distance with an em dash. |
| Coordinate point interaction | Point updates by mouse and keyboard | Dragging point A one grid unit changed x from −3 to −2; ArrowRight also changed x from −3 to −2 with snapping enabled. |
| Zoom and reset view | Zoom changes the graph scale and reset restores it | Zoom button changed visible grid labels from −10… to −8…; Reset view restored −10…. Wheel zoom changed the visible labels and reset restored the view. |
| Pan | Dragging empty graph space shifts the visible coordinate window | Dragging changed the first visible tick from −10 to −11; Reset view restored the default window. |
| Vertical line | Equation is x = c and slope is explicitly undefined | Displayed x = 2 and calculation steps included “m = undefined.” |
| Parallel lines | No single intersection is reported | Matching slopes with different intercepts displayed “Parallel — no intersection.” |
| Identical line points | No unique line is fabricated | Same point twice displayed an explanatory error and no equation. |
| Zero-radius circle | Equation and metrics are valid for r = 0 | At center (0, 0), displayed x² + y² = 0, area 0, and “On the circle” for the center point. |
| Negative circle radius | Invalid state is announced and metrics cleared | Displayed validation and cleared the area. |
| Conics | Equations and paths update for ellipse and vertical hyperbola | Both rendered non-empty paths; the vertical hyperbola displayed the correct swapped equation. Setting a = 0 displayed validation and hid the path. |
| Zero vector | Angle is undefined rather than divided by zero | Displayed “undefined (a zero vector has no direction).” |
| Quiz bank and filters | 50 questions; ten per topic; 3/4/3 difficulty split | The current quiz/localization test page reported 17 passed, 0 failed, including all three locale arrays, choice structure, language metadata, explanation formatting, and selection. |
| Mixed quiz | Includes all 50 questions in randomized order | The setup displayed 50 available; starting it showed Question 1/50. Randomized selection was checked in the quiz test page. |
| Complete mixed quiz | All selected items can be answered and final score includes all 50 | Answered all 50 in one browser run: 50 unique prompts, 50/50 (100%), five topic rows, zero incorrect-answer items, and one saved completion. |
| Topic quiz | Selecting one topic with all levels starts ten questions | In Turkish, Coordinates displayed 10 available and started at Question 1/10. |
| Difficulty filters | Individual topic/difficulty set has the corresponding 3, 4, or 3 questions | Automated quiz checks confirmed each of the 15 topic/difficulty counts; all-topic Easy/Medium/Hard returned 15/20/15. |
| Answer randomization | All three option arrays keep the correct answer aligned after shuffling | Quiz tests verified the correct option remains aligned in English, Polish, and Turkish, and confirmed answer order changes for a deterministic test sequence. |
| Quiz answer content | Each question has one correct option and an accurate explanation in all three languages | Reviewed all 50 Polish prompts, choices, answer indexes, formulas, and explanations against the existing question bank. Numeric/formula answers and answer indexes were preserved; each had exactly one correct choice by manual mathematical review. |
| Quiz feedback and incorrect retry | Show solution steps; final score/percentage and missed answers; retry only missed items | Completed the 10-question Coordinate quiz: 9/10 (90%), one incorrect-answer review item, and a retry quiz that finished at 1/1 (100%). |
| Quiz progress and saved history | Show current question number and preserve progress tracking | UI displayed Question 1/10 and Question 1/50. Existing storage keys and progress aggregation were retained. |
| Language/theme | English default; Polish, Turkish, and light theme are usable | Language selector displayed English, Polski, Türkçe; theme controls remained available. |
| Translation and document language | Interface, document metadata, accessible labels, and language setting follow the selection | Polish coverage reported no missing interface strings; `<html lang>`, page title, description, and tested aria labels updated. Selection remained Polish after reload. |
| Polish quiz language switching | Current question, score, selected answer, and feedback survive a language change | Automated quiz check switched an answered topic question to Polish and verified the same question progress and score with translated answer feedback retained. |
| Polish characters and notation | Required Polish characters render, decimals use commas, and coordinate pairs remain unambiguous | The test page found ą, ć, ę, ł, ń, ó, ś, ź, ż in rendered interface/question content. A live coordinate midpoint rendered as `(0,50; 3)` and calculation values used decimal commas. |
| Polish responsive layout | Longer Polish text does not cause horizontal overflow | At 320, 375, 768, 1024, and 1440 CSS-pixel viewport widths, document scroll width equalled client width. |
| Turkish step explanations | Roman-numeral ordinal punctuation does not split a sentence | “II. bölge” remained within one step; separate sentences were still numbered as separate steps. |
| Mobile layout/menu | No horizontal overflow and menu opens/closes | At 320, 375, 768, 1024, and 1440 CSS-pixel viewport widths, document scroll width equalled client width. The mobile menu expanded and collapsed after selecting a section. |
| Browser errors | No runtime errors during the observed load and interaction sequence | Final local browser run recorded zero page errors. This was a targeted check, not exhaustive error monitoring. |

## Polish language verification

The current local browser run reported **24 passed, 0 failed** on `tests/math-tests.html` and **17 passed, 0 failed** on `tests/quiz-tests.html`. The quiz checks cover every Polish interface key and all 50 prompts, options, and explanations. The integrated-browser UI check also exercised Polish-rendered results in all five modules, verified localStorage persistence across reload, and confirmed no observed page errors. The English default was retained when there is no saved language choice.

## Post-release live deployment verification

The first live check found that the browser was reusing an older, cached `script.js` (22,160 characters) that did not expose the quiz API and failed while attaching an event listener. A cache-busted request returned the current script, confirming stale asset caching as the cause. The HTML now versions the CSS and JavaScript asset URLs with `?v=2.0.1`.

After the follow-up GitHub Pages deployment:

| Check | Actual |
|---|---|
| Deployment | GitHub Pages workflow for commit `17c77d6` completed successfully. |
| Live assets | The page referenced `styles.css?v=2.0.1`, `math.js?v=2.0.1`, and `script.js?v=2.0.1`. |
| Application runtime | `GeometryMath` and `GeometryQuiz` loaded, the quiz bank contained 50 questions, and the observed page-error list was empty. |
| Deployed math test page | 24 passed; 0 failed. |
| Deployed quiz test page | 12 passed; 0 failed. |
| Live topic quiz | Coordinates started at Question 1 of 10 with four answer choices; answering displayed explanatory feedback and enabled the next-question control. |

## v2.1 Polish release deployment verification

| Check | Actual |
|---|---|
| Deployment | GitHub Pages workflow run [47585260320](https://github.com/kursatorun/interactive-geometry-lab/actions/runs/47585260320) for commit `4b60183` completed successfully. |
| Live page and assets | The published page returned HTTP 200 and referenced the versioned `styles.css`, `math.js`, and `script.js` assets at `v2.1.0`; the selector contained English, Polski, and Türkçe. |
| Live runtime | The page loaded in English with 50 questions available and no observed page errors after reload. |
| Live Polish quiz | A Coordinates quiz started at Question 1 of 10. Switching language during the active question retained Question 1 of 10 and rendered both the count and prompt in Polish. The browser's original local storage was restored after this check. |
| Test scope | The 24 math and 17 quiz/localization assertions were run locally before release. The v2.1 post-deployment check was a targeted live-page smoke test; the full assertion pages were not rerun against the deployed site. |

## Resets exercised

Coordinate values, line parameters, circle values, conic type/parameters, vector values, coordinate view, and quiz setup were reset during interaction checks. The module controls returned to their initial values and the default coordinate view.

## Not yet verified

- Touch interaction on a physical phone/tablet and behavior across multiple browser engines.
- Full tab-order review with a physical keyboard, screen reader, and other assistive technology.
- Long-duration storage behavior, private browsing restrictions, or quota/storage-disabled scenarios.
- Visual contrast and mathematical wording review by the student/instructor.

## Reproduction

Open `tests/math-tests.html` for the mathematical assertions. Open `index.html` for the app and repeat the inputs/actions in the table. The project has no package installation or build command.
