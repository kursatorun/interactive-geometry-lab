# Interactive Geometry Lab — short presentation

*B1-level English speaking notes, designed for about 3–5 minutes.*

## 1. What the project does

Hello. This project is called Interactive Geometry Lab. It is a small learning website for first-year Computer Science students. It teaches five topics: coordinates, lines, circles, conic sections, and vectors.

Each lesson has a short explanation, formulas, an example, and an interactive graph. Students can change values and see the calculations and graph update. The website also has a quiz with different topics and difficulty levels.

## 2. Why analytical geometry?

I chose analytical geometry because it connects mathematics with programming. Points and vectors are used in computer graphics, maps, games, and simulations. A graph can help students see what a formula means, not only read it.

## 3. How the tools work

The coordinate graph has two points. Students can move them with a mouse or with the arrow keys. The site calculates distance, midpoint, and quadrant. Other modules show line relationships, circle equations, conic curves, and vector results.

Students can choose English or Turkish and a dark or light theme. The quiz gives feedback and stores learning progress in the current browser. It does not need an account or a server.

## 4. How AI was used

The user prompts described the project goals and asked for staged implementation and honest testing. AI generated the local HTML, CSS, JavaScript, math helpers, tests, and draft documentation. The project uses no framework or paid API.

AI-generated work is not the same as a final academic review. The student still needs to check the code, formulas, translations, references, and course rules, and add or describe their own contribution as required by the instructor.

## 5. Problems and testing

The checks found several small issues. A vertical line did not say that its slope is undefined, and the quiz button could show the wrong question count; both were corrected. Switching to Turkish did not update the page language for assistive technology, and a sentence splitter broke after the Turkish ordinal “II.” These were also corrected and tested.

The mathematical test page reported 24 passed and zero failed. The quiz test page reported 12 passed and zero failed. I also checked identical points, a vertical line, parallel lines, an invalid circle radius, a zero-radius circle, invalid conic values, and a zero vector. I completed a 50-question quiz and checked its feedback and score. The responsive layout was checked at several widths, and keyboard arrow movement worked for a graph point.

## 6. What changed and what remains

The earlier version had three lessons and a ten-question quiz. This version has five learning modules, a 50-question bank, a mixed quiz that covers all 50 questions, two themes, two languages, and locally saved progress. Students can review and retry incorrect answers.

Some checks still need a person and real devices. Touchscreen use, screen-reader use, and full keyboard navigation need review. The project is published on GitHub Pages, but these tests do not replace hands-on accessibility review.

Thank you.
