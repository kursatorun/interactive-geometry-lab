# Development log

This log records development stages, not commit history. Git history and the GitHub Pages workflow record release and deployment events.

## Stage 1 — Inspect and plan

- Read the existing `index.html`, `styles.css`, `script.js`, and `README.md` before changing the site.
- The starting app had three lessons (coordinates, lines, circles), a dark responsive layout, and a ten-question quiz. It did not cover conics, vectors, bilingual settings, light theme, or a 30-question bank.
- Inspected the supplied live website as a baseline. No live-site changes were made.
- Planned to keep the project static and dependency-free, separate calculations from UI code, build the additional modules, then run mathematical and browser checks before writing up the results.

## Stage 2 — Application structure and visual system

- Replaced the page structure with an overview, sidebar navigation, and five lesson sections.
- Added responsive layouts and CSS theme variables for dark and light appearance.
- Kept HTML, CSS, JavaScript, and relative file paths compatible with static hosting.
- Added English and Turkish interface strings with English as the default.

## Stage 3 — Mathematical modules and calculations

- Added `math.js` for distance, midpoint, quadrant, line classification/intersection, circle calculations and point position, conic parameters, and vector operations.
- Added visual controls for coordinate points, zoom, snap, lines, circle and test point, conic type/orientation, and vector operations.
- Added validation for non-finite/out-of-range values and invalid geometric parameters. Zero radius, identical points, vertical lines, and zero-length vectors receive explicit handling.
- Added `tests/math-tests.html` and `tests/math-tests.js` as a package-free browser test page.

## Stage 4 — Quiz and saved progress

- Expanded the bilingual question bank to 50 unique items: ten per topic with three easy, four medium, and three hard questions in each.
- Added randomized mixed (all 50) and topic/difficulty-filtered quizzes, shuffled options with the correct answer index kept aligned, step-by-step feedback, incorrect-answer review/retry, score and topic summaries, and browser-local progress/settings.
- Kept progress local; no account or external database was added.

## Stage 5 — Verification and corrections

- Opened both browser test pages in the integrated browser; the math checks reported 24 passed and 0 failed, and the quiz-bank checks reported 10 passed and 0 failed.
- Exercised module calculations and UI behavior in the integrated browser, including invalid values, zero radius, identical points, vertical and parallel lines, conic orientation, zero vectors, quiz filtering/completion, responsive widths, mobile navigation, keyboard point movement, graph drag/pan, zoom, and reset view.
- Found that the vertical-line step text did not explicitly show the undefined slope. Updated it to display `m = undefined`.
- Found that a filtered quiz could contain fewer than ten questions while the start button still said “Start 10-question quiz.” Made that button label match the available question count in both languages.
- Added `tests/quiz-tests.html` to check bank size, topic/difficulty distribution, bilingual uniqueness, choice structure, answer-index alignment, filtering, and randomization.
- Completed a 50-question mixed quiz using all 50 unique items: the browser showed 50/50, 100%, five topic rows, and no incorrect-answer items. Also completed a topic quiz with one intentional miss and retried that missed question successfully.
- Reloaded the app and observed no browser console errors or page errors during the captured reload. This is not a claim about every browser or every possible interaction.

## Stage 6 — Documentation

- Replaced the outdated README content and created this log, `PROMPTS.md`, `TESTING.md`, and `PRESENTATION.md`.
- Recorded observed outcomes separately from checks that remain outstanding.

## Stage 7 — Final pre-release audit

- Re-ran the standalone math checks (24 passed, 0 failed) and quiz-bank checks (12 passed, 0 failed).
- Reviewed all 50 bilingual question records, answer choices, indexed answers, arithmetic/formula explanations, topic counts, and difficulty balance.
- Rechecked navigation targets, duplicate IDs, associated input labels, English/Turkish UI text, theme/language behavior, module calculations and resets, edge cases, quiz feedback/retry, and the complete 50-question mixed quiz.
- Corrected the document `lang` attribute when the interface language changes, so assistive technology receives the active language.
- Corrected explanation sentence splitting so Turkish Roman-numeral ordinals such as “II. bölge” are not mistaken for sentence boundaries; added regression checks for both fixes.
- Recorded actual results and outstanding checks in `TESTING.md`.

## Stage 8 — Live cache issue and deployment verification

- The first post-release live browser check loaded a cached pre-release `script.js`, which lacked the quiz API and failed during event-listener setup. A cache-busted request loaded the current source, identifying stale asset caching as the cause.
- Added a release query version to the CSS and JavaScript asset URLs so browsers fetch the deployed files instead of reusing stale copies.
- Verified the follow-up GitHub Pages deployment. The live page loaded both math and quiz APIs, reported 50 quiz questions, and produced no observed page errors.
- Re-ran the deployed browser test pages: math tests reported 24 passed and 0 failed; quiz tests reported 12 passed and 0 failed. A live Coordinates quiz started at Question 1 of 10 and displayed answer feedback.
- Recorded deployment results in `TESTING.md`. Physical touchscreen, full keyboard-only traversal, and assistive-technology checks remain outstanding.

## Stage 9 — Polish language support

- Added Polish to the language selector while keeping English as the default and retaining the selected language in the existing local settings.
- Translated the interface, five learning modules, accessible labels, dynamic messages, and all 50 quiz prompts, choices, and explanations. Added locale-aware Polish decimal formatting and coordinate separators.
- Kept quiz index, score, selected answer, and feedback when changing languages; added browser tests for this behavior and complete locale coverage.
- Local browser checks reported 24 math tests and 17 quiz/localization tests passed with no failures. Responsive checks at 320, 375, 768, 1024, and 1440 CSS pixels found no horizontal overflow.
- Updated the README, prompt record, and test documentation. Committed the release as `4b60183` (`Release v2.1 - Polish language support`) and pushed it to `main`.
- Verified the Pages workflow completed successfully. The live page returned HTTP 200 with v2.1.0 assets, English default, and all three language choices. A live Coordinates quiz started at Question 1 of 10; switching it to Polish retained the current question and showed the Polish question count and prompt. A reload smoke check observed 50 available quiz questions and no page errors.
- Recorded the deployment checks in `TESTING.md`. The complete 24 math and 17 quiz/localization assertion pages were run locally before the release; the post-deployment check was a targeted smoke test, not a rerun of both full assertion pages.

## Stage 10 — Professor feedback: controls and animated hero

- Inspected the existing page, styles, scripts, test pages, and documentation before editing; preserved all five lessons, graph logic, quiz content, language selection, and progress storage.
- Progressive enhancement converts all 24 bounded geometry number controls into native range sliders, retaining the existing IDs, limits, and event handlers. Added adjacent live value outputs and localized accessible value text. Ellipse and hyperbola `a` sliders use a positive semi-axis range; conic `b` now uses a 0.1 step.
- Added a mathematical SVG hero with a plotted curve, vector path, breathing coordinate grid, rotating wireframe, orbital geometry, and subtle particles. Added translated pause/resume controls, reduced-motion handling, title entrance animation, and tested pointer parallax on fine-pointer devices.
- Refined the dark palette with blue/cyan/purple accents, glass-like panels, slider/focus styling, and restrained hover transitions. Cache-busted the CSS and app script as v2.2.0.
- The first responsive check exposed horizontal overflow from the new absolute-positioned hero art. Clipped it to the hero row; rechecked widths 320, 375, 768, 1024, and 1440 CSS pixels with no horizontal overflow.
- Expanded translation coverage checks to English, Polish, and Turkish; this caught and fixed an existing missing Turkish application-error string.
- Added slider and hero assertions to the existing quiz/localization test page. Final local run: math tests **24 passed, 0 failed**; quiz, localization, and UI tests **24 passed, 0 failed**. Browser checks also exercised keyboard slider changes, translated values and controls in English/Polish/Turkish, reduced-motion behavior, and observed no console/page errors.
- Committed the implementation as `c950141` (`Upgrade sliders and animated geometry hero`) and pushed it to `main`.
- Verified the GitHub Pages workflow succeeded. The live page loaded v2.2.0 CSS/script assets, rendered all 24 sliders and the 50-question bank, and had no observed page/console errors. Live slider calculations and language changes were exercised.
- Ran the deployed math and quiz/localization assertion pages: **24 passed, 0 failed** each. Added those results to `TESTING.md`.

## Decisions and outstanding review

- No framework, package manager, backend, paid API, build step, or publishing change was needed.
- The graph remains bounded to a visible coordinate window; objects outside it can be clipped.
- Physical touchscreen behavior, full keyboard-only traversal, and assistive-technology use still need review.
- Slider behavior was exercised with browser and keyboard input at emulated viewport sizes; physical touch interaction and additional browser engines remain unverified.
- The student should check the generated work and documentation against the course rubric and make any personal contributions or corrections required by the instructor.
- The AI-generated Polish translations still need review by a Polish-speaking student or instructor.
