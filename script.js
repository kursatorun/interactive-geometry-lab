"use strict";

(() => {
  const defaults = { ax: -3, ay: 1, bx: 4, by: 5 };
  const chart = { width: 560, height: 440, min: -10, max: 10, padding: { left: 90, right: 90, top: 30, bottom: 30 } };
  const fields = {
    ax: document.querySelector("#point-a-x"),
    ay: document.querySelector("#point-a-y"),
    bx: document.querySelector("#point-b-x"),
    by: document.querySelector("#point-b-y")
  };
  const grid = document.querySelector("#distance-grid");
  const axes = document.querySelector("#distance-axes");
  const points = document.querySelector("#distance-points");
  const labels = document.querySelector("#distance-labels");
  const segment = document.querySelector("#distance-segment");
  const result = document.querySelector("#distance-result");
  const detail = document.querySelector("#distance-detail");
  const validation = document.querySelector("#distance-validation");
  const svgNS = "http://www.w3.org/2000/svg";

  function toX(x) {
    const span = chart.width - chart.padding.left - chart.padding.right;
    return chart.padding.left + (x - chart.min) / (chart.max - chart.min) * span;
  }

  function toY(y) {
    const span = chart.height - chart.padding.top - chart.padding.bottom;
    return chart.height - chart.padding.bottom - (y - chart.min) / (chart.max - chart.min) * span;
  }

  function svgElement(tag, attributes, text) {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function drawPlane(gridTarget, axesTarget) {
    const xStart = toX(chart.min);
    const xEnd = toX(chart.max);
    const yStart = toY(chart.max);
    const yEnd = toY(chart.min);

    for (let value = chart.min; value <= chart.max; value += 1) {
      const vertical = svgElement("line", { x1: toX(value), y1: yStart, x2: toX(value), y2: yEnd, class: "graph-gridline" });
      const horizontal = svgElement("line", { x1: xStart, y1: toY(value), x2: xEnd, y2: toY(value), class: "graph-gridline" });
      gridTarget.append(vertical, horizontal);
      if (value !== 0 && value % 2 === 0) {
        axesTarget.append(svgElement("text", { x: toX(value), y: toY(0) + 17, "text-anchor": "middle", class: "graph-tick-label" }, String(value)));
        axesTarget.append(svgElement("text", { x: toX(0) - 9, y: toY(value) + 3, "text-anchor": "end", class: "graph-tick-label" }, String(value)));
      }
    }

    axesTarget.append(
      svgElement("line", { x1: xStart, y1: toY(0), x2: xEnd, y2: toY(0), class: "graph-axis" }),
      svgElement("line", { x1: toX(0), y1: yStart, x2: toX(0), y2: yEnd, class: "graph-axis" }),
      svgElement("text", { x: xEnd - 2, y: toY(0) - 9, "text-anchor": "end", class: "graph-axis-label" }, "x"),
      svgElement("text", { x: toX(0) + 10, y: yStart + 10, class: "graph-axis-label" }, "y")
    );
  }

  function readPoints() {
    const values = {};
    for (const [key, input] of Object.entries(fields)) {
      const value = input.valueAsNumber;
      if (!Number.isFinite(value) || value < chart.min || value > chart.max) {
        return { error: `${input.previousElementSibling.textContent} must be between ${chart.min} and ${chart.max}.` };
      }
      values[key] = value;
    }
    return { values };
  }

  function formatNumber(value) {
    return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  }

  function updateDistance() {
    const input = readPoints();
    if (input.error) {
      validation.textContent = input.error;
      result.textContent = "—";
      detail.textContent = "Enter valid coordinates";
      segment.setAttribute("visibility", "hidden");
      points.replaceChildren();
      labels.replaceChildren();
      return;
    }

    const { ax, ay, bx, by } = input.values;
    const deltaX = bx - ax;
    const deltaY = by - ay;
    const distance = Math.hypot(deltaX, deltaY);
    const aX = toX(ax);
    const aY = toY(ay);
    const bX = toX(bx);
    const bY = toY(by);

    validation.textContent = ax === bx && ay === by ? "Both points are identical; the distance is zero." : "";
    segment.setAttribute("x1", aX);
    segment.setAttribute("y1", aY);
    segment.setAttribute("x2", bX);
    segment.setAttribute("y2", bY);
    segment.removeAttribute("visibility");
    points.replaceChildren(
      svgElement("circle", { cx: aX, cy: aY, r: 7, class: "graph-point-a" }),
      svgElement("circle", { cx: bX, cy: bY, r: 7, class: "graph-point-b" })
    );
    labels.replaceChildren(
      svgElement("text", { x: aX + 10, y: aY - 12, class: "graph-point-label" }, "A"),
      svgElement("text", { x: bX + 10, y: bY - 12, class: "graph-point-label" }, "B"),
      svgElement("text", { x: aX, y: aY + 22, class: "graph-coordinate-label" }, `(${formatNumber(ax)}, ${formatNumber(ay)})`),
      svgElement("text", { x: bX, y: bY + 22, class: "graph-coordinate-label" }, `(${formatNumber(bx)}, ${formatNumber(by)})`)
    );
    result.textContent = formatNumber(distance);
    detail.textContent = `√(${formatNumber(deltaX)}² + ${formatNumber(deltaY)}²)`;
  }

  Object.values(fields).forEach((input) => input.addEventListener("input", updateDistance));
  document.querySelector("#reset-distance").addEventListener("click", () => {
    for (const [key, input] of Object.entries(fields)) input.value = defaults[key];
    updateDistance();
    fields.ax.focus();
  });

  const lineDefaults = { slope: 1, intercept: 1, x: 2, vertical: false };
  const lineFields = {
    slope: document.querySelector("#line-slope"),
    intercept: document.querySelector("#line-intercept"),
    x: document.querySelector("#line-x-value")
  };
  const lineMode = document.querySelector("#vertical-line-enabled");
  const linePlot = document.querySelector("#line-plot");
  const lineAnnotation = document.querySelector("#line-annotation");
  const lineEquation = document.querySelector("#line-equation");
  const lineSlopeValue = document.querySelector("#line-slope-value");
  const lineInterceptValue = document.querySelector("#line-intercept-value");
  const lineValidation = document.querySelector("#line-validation");

  function validField(input, allowZero = true) {
    const value = input.valueAsNumber;
    const minimum = allowZero ? chart.min : 0;
    return Number.isFinite(value) && value >= minimum && value <= chart.max;
  }

  function formatLineEquation(slope, intercept) {
    if (slope === 0) return `y = ${formatNumber(intercept)}`;
    const xTerm = slope === 1 ? "x" : slope === -1 ? "−x" : `${formatNumber(slope)}x`;
    if (intercept === 0) return `y = ${xTerm}`;
    return `y = ${xTerm} ${intercept < 0 ? "−" : "+"} ${formatNumber(Math.abs(intercept))}`;
  }

  function lineIntersections(slope, intercept) {
    const candidates = [];
    const add = (x, y) => {
      if (x >= chart.min - 1e-9 && x <= chart.max + 1e-9 && y >= chart.min - 1e-9 && y <= chart.max + 1e-9
        && !candidates.some((point) => Math.abs(point.x - x) < 1e-9 && Math.abs(point.y - y) < 1e-9)) {
        candidates.push({ x, y });
      }
    };
    if (slope === 0) return [{ x: chart.min, y: intercept }, { x: chart.max, y: intercept }];
    for (const x of [chart.min, chart.max]) add(x, slope * x + intercept);
    for (const y of [chart.min, chart.max]) add((y - intercept) / slope, y);
    return candidates.slice(0, 2);
  }

  function updateLine() {
    const vertical = lineMode.checked;
    const input = vertical ? lineFields.x : null;
    const invalid = vertical
      ? !validField(lineFields.x)
      : !validField(lineFields.slope) || !validField(lineFields.intercept);

    document.querySelector("#slope-field").hidden = vertical;
    document.querySelector("#intercept-field").hidden = vertical;
    document.querySelector("#vertical-field").hidden = !vertical;
    lineFields.slope.disabled = vertical;
    lineFields.intercept.disabled = vertical;

    if (invalid) {
      const field = input || (!validField(lineFields.slope) ? lineFields.slope : lineFields.intercept);
      lineValidation.textContent = `${field.previousElementSibling.textContent} must be between ${chart.min} and ${chart.max}.`;
      lineEquation.textContent = "—";
      lineSlopeValue.textContent = "—";
      lineInterceptValue.textContent = "—";
      linePlot.setAttribute("visibility", "hidden");
      lineAnnotation.replaceChildren();
      return;
    }

    lineValidation.textContent = "";
    linePlot.removeAttribute("visibility");
    const first = vertical
      ? { x: lineFields.x.valueAsNumber, y: chart.min }
      : lineIntersections(lineFields.slope.valueAsNumber, lineFields.intercept.valueAsNumber)[0];
    const second = vertical
      ? { x: lineFields.x.valueAsNumber, y: chart.max }
      : lineIntersections(lineFields.slope.valueAsNumber, lineFields.intercept.valueAsNumber)[1];
    if (!first || !second) {
      lineValidation.textContent = "This line does not cross the visible coordinate window.";
      linePlot.setAttribute("visibility", "hidden");
      lineEquation.textContent = "—";
      return;
    }
    linePlot.setAttribute("x1", toX(first.x));
    linePlot.setAttribute("y1", toY(first.y));
    linePlot.setAttribute("x2", toX(second.x));
    linePlot.setAttribute("y2", toY(second.y));

    if (vertical) {
      const x = lineFields.x.valueAsNumber;
      lineEquation.textContent = `x = ${formatNumber(x)}`;
      lineSlopeValue.textContent = "undefined";
      lineInterceptValue.textContent = "none";
      lineAnnotation.replaceChildren(svgElement("text", { x: toX(x) + 8, y: toY(8), class: "line-equation-label" }, `x = ${formatNumber(x)}`));
    } else {
      const slope = lineFields.slope.valueAsNumber;
      const intercept = lineFields.intercept.valueAsNumber;
      lineEquation.textContent = formatLineEquation(slope, intercept);
      lineSlopeValue.textContent = formatNumber(slope);
      lineInterceptValue.textContent = formatNumber(intercept);
      lineAnnotation.replaceChildren(svgElement("text", {
        x: toX(7),
        y: toY(slope * 7 + intercept) - 9,
        class: "line-equation-label"
      }, formatLineEquation(slope, intercept)));
    }
  }

  Object.values(lineFields).forEach((input) => input.addEventListener("input", updateLine));
  lineMode.addEventListener("change", updateLine);
  document.querySelector("#reset-line").addEventListener("click", () => {
    lineFields.slope.value = lineDefaults.slope;
    lineFields.intercept.value = lineDefaults.intercept;
    lineFields.x.value = lineDefaults.x;
    lineMode.checked = lineDefaults.vertical;
    updateLine();
    lineFields.slope.focus();
  });

  const circleDefaults = { h: 2, k: 1, radius: 4 };
  const circleFields = {
    h: document.querySelector("#circle-center-x"),
    k: document.querySelector("#circle-center-y"),
    radius: document.querySelector("#circle-radius")
  };
  const circleShape = document.querySelector("#circle-shape");
  const circleRadiusLine = document.querySelector("#circle-radius-line");
  const circleAnnotation = document.querySelector("#circle-annotation");
  const circleEquation = document.querySelector("#circle-equation");
  const circleValidation = document.querySelector("#circle-validation");
  const circleArea = document.querySelector("#circle-area");
  const circleCircumference = document.querySelector("#circle-circumference");
  const pixelsPerUnit = (chart.width - chart.padding.left - chart.padding.right) / (chart.max - chart.min);

  function formatCircleEquation(h, k, radius) {
    const xPart = h === 0 ? "x²" : h < 0 ? `(x + ${formatNumber(Math.abs(h))})²` : `(x − ${formatNumber(h)})²`;
    const yPart = k === 0 ? "y²" : k < 0 ? `(y + ${formatNumber(Math.abs(k))})²` : `(y − ${formatNumber(k)})²`;
    return `${xPart} + ${yPart} = ${formatNumber(radius * radius)}`;
  }

  function updateCircle() {
    const invalid = Object.entries(circleFields).find(([key, input]) => !validField(input, key !== "radius"));
    if (invalid) {
      circleValidation.textContent = `${invalid[1].previousElementSibling.textContent} must be between ${invalid[0] === "radius" ? "0" : chart.min} and ${chart.max}.`;
      circleShape.setAttribute("visibility", "hidden");
      circleRadiusLine.setAttribute("visibility", "hidden");
      circleAnnotation.replaceChildren();
      circleEquation.textContent = "—";
      circleArea.textContent = "—";
      circleCircumference.textContent = "—";
      return;
    }

    const h = circleFields.h.valueAsNumber;
    const k = circleFields.k.valueAsNumber;
    const radius = circleFields.radius.valueAsNumber;
    const centerX = toX(h);
    const centerY = toY(k);
    const edgeX = toX(h + radius);
    const radiusPixels = radius * pixelsPerUnit;

    circleValidation.textContent = radius === 0 ? "A radius of zero is a single point; its area and circumference are zero." : "";
    circleShape.setAttribute("cx", centerX);
    circleShape.setAttribute("cy", centerY);
    circleShape.setAttribute("r", radiusPixels);
    circleShape.removeAttribute("visibility");
    circleRadiusLine.setAttribute("x1", centerX);
    circleRadiusLine.setAttribute("y1", centerY);
    circleRadiusLine.setAttribute("x2", edgeX);
    circleRadiusLine.setAttribute("y2", centerY);
    circleRadiusLine.setAttribute("visibility", radius === 0 ? "hidden" : "visible");
    circleAnnotation.replaceChildren(
      svgElement("circle", { cx: centerX, cy: centerY, r: 5, class: "circle-center-point" }),
      svgElement("text", { x: centerX + 9, y: centerY - 11, class: "circle-label" }, `(${formatNumber(h)}, ${formatNumber(k)})`),
      ...(radius === 0 ? [] : [svgElement("text", { x: centerX + radiusPixels / 2 - 4, y: centerY - 8, class: "circle-radius-label" }, `r = ${formatNumber(radius)}`)])
    );
    circleEquation.textContent = formatCircleEquation(h, k, radius);
    circleArea.textContent = formatNumber(Math.PI * radius * radius);
    circleCircumference.textContent = formatNumber(2 * Math.PI * radius);
  }

  Object.values(circleFields).forEach((input) => input.addEventListener("input", updateCircle));
  document.querySelector("#reset-circle").addEventListener("click", () => {
    for (const [key, input] of Object.entries(circleFields)) input.value = circleDefaults[key];
    updateCircle();
    circleFields.h.focus();
  });

  const questions = [
    { prompt: "What is the distance between (1, 2) and (4, 6)?", options: ["4 units", "5 units", "7 units", "25 units"], answer: 1, explanation: "The changes are 3 horizontally and 4 vertically, so d = √(3² + 4²) = 5." },
    { prompt: "What is the distance between two identical points?", options: ["1 unit", "It is undefined", "0 units", "It depends on the coordinates"], answer: 2, explanation: "Both coordinate differences are zero, so the distance formula gives √(0² + 0²) = 0." },
    { prompt: "What is the slope of the line y = −3x + 2?", options: ["2", "−3", "3", "−2"], answer: 1, explanation: "In y = mx + b, m is the coefficient of x. Here m = −3." },
    { prompt: "Where does y = 2x − 5 cross the y-axis?", options: ["(−5, 0)", "(0, 2)", "(0, −5)", "(2, 0)"], answer: 2, explanation: "The y-intercept is b = −5, so the line crosses the y-axis at (0, −5)." },
    { prompt: "Which equation describes a vertical line through x = 4?", options: ["y = 4", "x = 4", "y = 4x", "x + y = 4"], answer: 1, explanation: "Every point on the vertical line has x-coordinate 4, so its equation is x = 4. Its slope is undefined." },
    { prompt: "What is the slope of the line through (1, 2) and (3, 6)?", options: ["1", "2", "3", "4"], answer: 1, explanation: "Slope is change in y divided by change in x: (6 − 2) / (3 − 1) = 4 / 2 = 2." },
    { prompt: "A circle has center (2, −1) and radius 3. What is its equation?", options: ["(x + 2)² + (y − 1)² = 9", "(x − 2)² + (y + 1)² = 9", "(x − 2)² + (y + 1)² = 3", "(x + 2)² + (y − 1)² = 3"], answer: 1, explanation: "Use (x − h)² + (y − k)² = r². Substituting h = 2, k = −1, and r = 3 gives (x − 2)² + (y + 1)² = 9." },
    { prompt: "What is the radius of (x − 1)² + (y + 3)² = 16?", options: ["16", "8", "4", "−4"], answer: 2, explanation: "The right side equals r². Since r² = 16, the nonnegative radius is r = 4." },
    { prompt: "What is the area of a circle with radius 2?", options: ["2π square units", "4π square units", "8π square units", "4 square units"], answer: 1, explanation: "Area is πr², so π × 2² = 4π square units." },
    { prompt: "What shape does a circle with radius zero represent?", options: ["A line", "A circle of unit area", "A single point at its center", "An invalid equation"], answer: 2, explanation: "With r = 0, only the center is zero units from itself. It is a valid degenerate circle consisting of one point." }
  ];
  const quizQuestion = document.querySelector("#quiz-question");
  const quizOptions = document.querySelector("#quiz-options");
  const quizFeedback = document.querySelector("#quiz-feedback");
  const quizNext = document.querySelector("#quiz-next");
  const quizScore = document.querySelector("#quiz-score");
  const quizProgressLabel = document.querySelector("#quiz-progress-label");
  const quizProgressBar = document.querySelector("#quiz-progress-bar");
  const quizProgressCount = document.querySelector("#quiz-progress-count");
  const quizHint = document.querySelector("#quiz-hint");
  let quizIndex = 0;
  let quizPoints = 0;
  let quizAnswered = false;

  function updateQuizScore() {
    const denominator = document.createElement("small");
    denominator.textContent = `/ ${questions.length}`;
    quizScore.replaceChildren(document.createTextNode(String(quizPoints)), denominator);
    quizProgressCount.textContent = `${quizAnswered ? quizIndex + 1 : quizIndex} answered`;
    quizProgressBar.style.width = `${(quizAnswered ? quizIndex + 1 : quizIndex) / questions.length * 100}%`;
  }

  function showQuestion() {
    const question = questions[quizIndex];
    quizAnswered = false;
    quizQuestion.textContent = question.prompt;
    quizOptions.replaceChildren();
    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "quiz-option";
      button.type = "button";
      button.textContent = option;
      button.addEventListener("click", () => answerQuestion(index));
      quizOptions.append(button);
    });
    quizFeedback.hidden = true;
    quizFeedback.textContent = "";
    quizNext.disabled = true;
    quizNext.innerHTML = `Next question <span aria-hidden="true">→</span>`;
    quizHint.textContent = "Choose the best answer to see why.";
    quizProgressLabel.textContent = `QUESTION ${String(quizIndex + 1).padStart(2, "0")} / ${questions.length}`;
    updateQuizScore();
  }

  function answerQuestion(selected) {
    if (quizAnswered) return;
    quizAnswered = true;
    const question = questions[quizIndex];
    const correct = selected === question.answer;
    if (correct) quizPoints += 1;
    Array.from(quizOptions.children).forEach((button, index) => {
      button.disabled = true;
      if (index === question.answer) button.classList.add("correct-answer");
      else if (index === selected) button.classList.add("incorrect-answer");
    });
    quizFeedback.className = `quiz-feedback ${correct ? "feedback-correct" : "feedback-incorrect"}`;
    quizFeedback.textContent = `${correct ? "Correct!" : "Not quite."} ${question.explanation}`;
    quizFeedback.hidden = false;
    quizNext.disabled = false;
    quizNext.innerHTML = quizIndex === questions.length - 1
      ? `See your results <span aria-hidden="true">→</span>`
      : `Next question <span aria-hidden="true">→</span>`;
    quizHint.textContent = correct ? "Nice work—keep going." : "Use the explanation to connect the steps.";
    updateQuizScore();
    quizNext.focus();
  }

  function finishQuiz() {
    quizQuestion.textContent = quizPoints === questions.length ? "Perfect score. You’ve got the geometry." : "That’s the lab complete.";
    quizOptions.replaceChildren();
    quizFeedback.className = "quiz-feedback feedback-summary";
    quizFeedback.textContent = `You scored ${quizPoints} out of ${questions.length}. Use the lessons above to review any ideas you want to strengthen.`;
    quizFeedback.hidden = false;
    quizHint.textContent = "Ready for another round?";
    quizNext.disabled = false;
    quizNext.innerHTML = `Try again <span aria-hidden="true">↻</span>`;
    quizProgressLabel.textContent = "LAB COMPLETE";
    quizProgressCount.textContent = `${questions.length} answered`;
    quizProgressBar.style.width = "100%";
  }

  quizNext.addEventListener("click", () => {
    if (quizIndex === questions.length) {
      quizIndex = 0;
      quizPoints = 0;
      showQuestion();
    } else if (quizIndex === questions.length - 1) {
      quizIndex = questions.length;
      finishQuiz();
    } else {
      quizIndex += 1;
      showQuestion();
    }
  });

  drawPlane(grid, axes);
  drawPlane(document.querySelector("#line-grid"), document.querySelector("#line-axes"));
  drawPlane(document.querySelector("#circle-grid"), document.querySelector("#circle-axes"));
  updateDistance();
  updateLine();
  updateCircle();
  showQuestion();

  const navLinks = Array.from(document.querySelectorAll('.main-nav a[href^="#"]'));
  const lessonSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
      if (!current) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${current.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5, 1] });
    lessonSections.forEach((section) => sectionObserver.observe(section));
  }
})();
