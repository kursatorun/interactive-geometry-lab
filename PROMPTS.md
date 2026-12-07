# Development prompts

This file records the user prompts that guided this work. The quoted text is copied from the conversation (short excerpts are marked as excerpts); the objectives and outcomes below describe the resulting local changes. No other AI prompt history is claimed.

## 1. Initial staged website request

> “Create a modern, responsive interactive learning website called Interactive Geometry Lab for university students learning analytical geometry.”
>
> “Use HTML, CSS and vanilla JavaScript. Create index.html, styles.css, script.js and update README.md.”
>
> “Work in stages. Start with the website structure and first learning section. Verify the calculations and functionality before expanding the remaining sections.”

**Objective:** Build a static educational site with coordinate geometry, lines, circles, graphs, quiz, accessible controls, and GitHub Pages compatibility.

**Result:** The existing project already contained the initial three lessons and quiz. The later upgrade extended the local site to five modules and added a separate math module and browser-run mathematical tests.

## 2. Existing-site review request

> “Review my existing Interactive Geometry Lab website against the final project requirements.”
>
> “Verify all mathematical formulas and calculations. Test identical points, vertical lines, zero radius and invalid inputs. Verify all interactive graphs, reset buttons and quiz feedback. Check mobile responsiveness and keyboard accessibility.”
>
> “Fix any verified problems. Preserve the existing visual design. Do not invent test results or commit history.”

**Objective:** Audit actual behavior and document only observed test outcomes.

**Result:** The current changes preserve a static GitHub Pages structure. This pass used a 24-case math page and integrated-browser UI checks; the specific checks and limits are in [`TESTING.md`](TESTING.md).

## 3. University-platform upgrade request

> “Act as a senior frontend developer, mathematics educator, UI/UX designer, and software testing engineer.”
>
> “Upgrade my existing Interactive Geometry Lab website into a professional, interactive educational platform for first-year Computer Science students.”
>
> “Inspect all existing files before making changes.”
>
> “Implement responsive desktop, tablet, and mobile layouts; dark and light themes; English and Turkish language options, with English as the default.”
>
> “Improve existing modules and add the following where missing: Conic Sections … Vectors.”
>
> “Implement at least 30 mathematically verified questions in the question bank.”
>
> “Create or update README.md, PROMPTS.md, DEVELOPMENT_LOG.md, TESTING.md, and PRESENTATION.md.”
>
> “Do not automatically push changes to GitHub or overwrite the published version without my approval.”

**Objective:** Extend the original learning app without introducing paid services or unnecessary dependencies, and provide honest university documentation.

**Result at that stage:** The app had five interactive modules, bilingual/theme settings, a 30-question quiz, local progress storage, and the five requested documentation files. The later quiz-specific prompt below expands the question bank to 50. That implementation stage did not commit or publish changes; the final release prompt later authorized a release commit and push.

## 4. Quiz expansion prompt

> “Improve the existing quiz system in Interactive Geometry Lab.
>
> Currently, each mathematical topic provides only 2 questions during a quiz. Increase this to 10 questions per topic.
>
> Requirements:
> - Coordinate Geometry: 10 questions.
> - Lines: 10 questions.
> - Circles: 10 questions.
> - Conic Sections: 10 questions.
> - Vectors: 10 questions.
> - Minimum total: 50 unique questions.
> - When a user selects an individual topic, the quiz must contain 10 questions, not 2.
> - Add a mixed quiz mode covering all 50 questions.
> - Include 3 easy, 4 medium, and 3 hard questions per topic.
> - Randomize question order and answer choices.
> - Provide detailed explanations and step-by-step solutions after each answer.
> - Support both English and Turkish.
> - Display question progress, such as Question 4/10.
> - Display the final score, percentage, and incorrect answers.
> - Allow users to retry incorrect questions.
> - Preserve the existing learning progress system.
> Verify every question, answer, and mathematical calculation. Ensure that each multiple-choice question has exactly one correct answer.
>
> Maintain the existing website design and functionality. Do not modify unrelated modules.
>
> Update the relevant documentation and execute all available tests. Report the actual test results.
>
> Do not commit or push changes to GitHub without my approval.”

**Objective:** Increase each topic to ten questions, create a mixed 50-question quiz, add answer shuffling and incorrect-answer retry, and verify/document the quiz without publishing changes.

**Result:** Added 20 questions to the existing bank, balanced every topic at 3 easy/4 medium/3 hard, shuffled questions and choices while retaining answer mapping, added incorrect-answer review/retry, and added a quiz-bank test page. The work remained local at that stage; a later user request authorized the release push.

## 5. Final pre-release audit request

> “Perform a final pre-release audit of the entire Interactive Geometry Lab project.
>
> Verify all 50 questions, mathematical calculations, answer choices, translations, interactive modules, navigation, and documentation.
>
> Ensure that every quiz question has exactly one correct answer.
>
> Run all available tests and fix any remaining issues. Do not introduce unnecessary new features.
>
> If the final checks pass, commit the changes with the message "Release v2.0 - Enhanced Interactive Geometry Lab" and push them to GitHub.
>
> Verify that GitHub Pages successfully deploys the updated website.
>
> Report the final live URL, actual test results, and any remaining limitations.”

**Objective:** Complete the pre-release checks, resolve verified defects, and publish only after local verification passes.

**Result:** The audit corrected document-language metadata and Turkish explanation sentence splitting, then re-ran the math, quiz-bank, and browser checks. The commit and Pages outcome are tracked in repository history and the deployment workflow.

## 6. Verification and correction prompts during this work

The user requirements also directed the work to test actual edge cases, preserve the design, document the real results, and report remaining issues. Browser checks exposed two clarity defects, which were corrected: the vertical-line calculation steps now state that slope is undefined, and the quiz button now reflects the number of questions available under the selected filters.

## 7. Polish language support prompt

> Add full Polish (Polski) language support to the existing Interactive Geometry Lab website.
>
> Requirements:
> - Support English, Polish, and Turkish.
> - Keep English as the default language.
> - Add Polski to the existing language selector.
> - Translate all navigation elements, buttons, headings, instructions, and interface messages.
> - Translate all five mathematical learning modules.
> - Translate all 50 quiz questions, answer choices, feedback messages, and step-by-step solutions.
> - Use accurate Polish mathematical terminology suitable for university students.
> - Preserve mathematical formulas, calculations, and correct answers.
> - Save the selected language using localStorage.
> - Allow language switching without losing quiz progress.
> - Ensure Polish characters display correctly: ą, ć, ę, ł, ń, ó, ś, ź, ż.
> - Check responsive layouts for longer Polish text.
> - Preserve all existing functionality and design.
> - Verify translation completeness and run all existing mathematical and quiz tests.
> - Update README.md, PROMPTS.md, DEVELOPMENT_LOG.md, and TESTING.md.
>
> If all available tests pass, commit the changes with the message "Release v2.1 - Polish language support" and push to GitHub.
>
> Verify the GitHub Pages deployment and report actual test results and remaining limitations.
>
> Do not modify unrelated features or fabricate test results.

## 8. Professor feedback: slider controls and animated hero

> “Make it more interactive.
> Use sliders with values instead of fields to be filled.
> Include some animation in the banner.
> The page should have a WOW effect.”
>
> “Do not rebuild the project from scratch. Inspect the existing repository first and improve it while preserving its mathematical accuracy and existing functionality.”
>
> The request also required responsive, accessible sliders with instant graph/equation updates and reset controls; an interactive animated mathematics hero with a play/pause option; stronger blue, cyan, and purple styling; three-language support; reduced-motion behavior; automated tests; documentation; and a GitHub Pages deployment check.

**Objective:** Address the professor's interaction and visual feedback directly while retaining the current static app, its five mathematical modules, translations, 50-question quiz, and GitHub Pages compatibility.

**Result:** Converted the 24 bounded geometry parameters to native range sliders with visible localized values and accessibility text. Added slider tests for immediate coordinate, line, circle, conic, and vector changes; reset synchronization; and keyboard input. Created a mathematical SVG hero with translated pause/resume controls and reduced-motion support. Updated design and documentation; test and deployment results are recorded in `TESTING.md` after they are actually run.

## Authorship and review

The implementation and these documentation drafts were AI-generated from the user prompts above. The student should review the code, mathematics, sources, translations, and assignment requirements, and perform any required personal, device, or instructor-led checks before submission. This file does not claim independent student contributions.
