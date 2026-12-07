"use strict";

(() => {
  const results = document.querySelector("#results");
  let passed = 0;
  let failed = 0;

  function test(name, assertion) {
    const item = document.createElement("li");
    try {
      assertion();
      item.className = "pass";
      item.textContent = `PASS — ${name}`;
      passed += 1;
    } catch (error) {
      item.className = "fail";
      item.textContent = `FAIL — ${name}: ${error.message}`;
      failed += 1;
    }
    results.append(item);
  }

  function equal(actual, expected) {
    if (actual !== expected) throw new Error(`expected ${expected}, received ${actual}`);
  }

  function check(readyEvent) {
    const api = readyEvent.currentTarget.contentWindow.GeometryQuiz;
    if (!api) {
      document.querySelector("#summary").textContent = "FAIL — the quiz data did not load.";
      return;
    }

    const questions = api.questions;
    const topics = ["coordinates", "lines", "circles", "conics", "vectors"];
    const difficulties = { easy: 3, medium: 4, hard: 3 };
    const identityRandom = () => 0;
    const shuffleRandom = (() => {
      let value = 0;
      return () => { value = (value + 0.37) % 1; return value; };
    })();

    test("50 total questions", () => equal(questions.length, 50));
    test("question IDs and prompts are unique in all three languages", () => {
      equal(new Set(questions.map((question) => question.id)).size, 50);
      [0, 1, 2].forEach((language) => equal(new Set(questions.map((question) => question.prompt[language])).size, 50));
    });
    test("each topic has ten questions", () => {
      topics.forEach((topic) => equal(questions.filter((question) => question.topic === topic).length, 10));
    });
    test("each topic has the requested difficulty distribution", () => {
      topics.forEach((topic) => Object.entries(difficulties).forEach(([difficulty, count]) => {
        equal(questions.filter((question) => question.topic === topic && question.difficulty === difficulty).length, count);
      }));
    });
    test("every item has prompts and step explanations in all three languages", () => {
      questions.forEach((question) => {
        equal(question.prompt.length, 3);
        equal(question.explanation.length, 3);
        if (question.prompt.some((prompt) => !prompt.trim()) || question.explanation.some((explanation) => explanation.trim().length < 20)) {
          throw new Error(`${question.id} is missing a useful explanation`);
        }
      });
    });
    test("language selection updates the document language", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const selector = appWindow.document.querySelector("#language-select");
      const originalLanguage = selector.value;
      try {
        ["pl", "tr", "en"].forEach((language) => {
          selector.value = language;
          selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
          equal(appWindow.document.documentElement.lang, language);
          equal(JSON.parse(appWindow.localStorage.getItem("geometry-lab-settings-v2")).language, language);
        });
      } finally {
        selector.value = originalLanguage;
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
      }
    });
    test("Turkish explanation formatting keeps Roman-numeral ordinals intact", () => {
      const explanation = "Negatif x ve pozitif y, noktayı II. bölgeye yerleştirir.";
      equal(api.formatExplanation(explanation, "tr"), `Adım 1: ${explanation}`);
      equal(api.formatExplanation("İlk adım tamamlandı. İkinci adım tamamlandı.", "tr"), "Adım 1: İlk adım tamamlandı. Adım 2: İkinci adım tamamlandı.");
    });
    test("every locale covers all interface strings", () => {
      ["en", "pl", "tr"].forEach((locale) => {
        const coverage = api.translationCoverage(locale);
        equal(coverage.translated, coverage.total);
        equal(coverage.missing.length, 0);
      });
    });
    test("Polish explanation formatting recognizes accented sentence starts", () => {
      equal(api.formatExplanation("Punkt leży w ćwiartce. Współrzędna x jest ujemna.", "pl"), "Krok 1: Punkt leży w ćwiartce. Krok 2: Współrzędna x jest ujemna.");
    });
    test("geometry parameters are accessible range sliders with live readouts", () => {
      const appDocument = readyEvent.currentTarget.contentWindow.document;
      const sliders = Array.from(appDocument.querySelectorAll('#main-content input[type="range"]'));
      equal(sliders.length, 24);
      sliders.forEach((slider) => {
        if (!slider.labels.length) throw new Error(`${slider.id} has no accessible label`);
        if (!slider.parentElement.querySelector("output")) throw new Error(`${slider.id} has no visible value`);
        if (![slider.min, slider.max, slider.step].every((value) => Number.isFinite(Number(value)))) {
          throw new Error(`${slider.id} has an invalid range`);
        }
      });
    });
    test("moving a coordinate slider updates its value and distance immediately", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const slider = appDocument.querySelector("#coord-ax");
      const originalValue = slider.value;
      try {
        slider.value = "-2";
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        equal(slider.parentElement.querySelector("output").value, "-2");
        const distance = Number(appDocument.querySelector("#coordinate-distance").textContent.replace(",", "."));
        if (Math.abs(distance - Math.sqrt(52)) > 0.01) throw new Error(`expected √52 distance, received ${distance}`);
        appDocument.querySelector("#reset-coordinates").click();
        equal(slider.value, "-3");
        equal(slider.parentElement.querySelector("output").value, "-3");
      } finally {
        slider.value = originalValue;
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
      }
    });
    test("line slope slider updates the equation immediately", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const slider = appDocument.querySelector("#line-slope");
      const originalValue = slider.value;
      try {
        slider.value = "2";
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        equal(appDocument.querySelector("#line-two-equation").textContent, "y = 2x + 1");
      } finally {
        slider.value = originalValue;
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
      }
    });
    test("circle radius slider supports a zero-radius point circle", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const slider = appDocument.querySelector("#circle-r");
      const originalValue = slider.value;
      try {
        slider.value = "0";
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        equal(appDocument.querySelector("#circle-area").textContent, "0");
        equal(appDocument.querySelector("#circle-plot").getAttribute("r"), "0");
        equal(slider.parentElement.querySelector("output").value, "0");
      } finally {
        slider.value = originalValue;
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
      }
    });
    test("vector component slider updates dot product and resultant", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const slider = appDocument.querySelector("#vector-ax");
      const originalValue = slider.value;
      try {
        slider.value = "5";
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        equal(appDocument.querySelector("#vector-dot").textContent, "13");
        if (!appDocument.querySelector("#vector-resultant").textContent.includes("6")) {
          throw new Error("resultant vector did not update after its component changed");
        }
      } finally {
        slider.value = originalValue;
        slider.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
      }
    });
    test("conic sliders keep ellipse parameters positive and update the equation", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const type = appDocument.querySelector("#conic-type");
      const a = appDocument.querySelector("#conic-a");
      const originalType = type.value;
      const originalA = a.value;
      try {
        a.value = "-2";
        a.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        if (!appDocument.querySelector("#conic-equation").textContent.includes("2")) {
          throw new Error("parabola equation did not respond to its slider");
        }
        type.value = "ellipse";
        type.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
        equal(a.value, "0.5");
        equal(a.min, "0.5");
        const equation = appDocument.querySelector("#conic-equation").textContent;
        if (!equation.includes("0.25") && !equation.includes("0,25")) {
          throw new Error("ellipse equation did not use the updated positive semi-axis");
        }
      } finally {
        type.value = originalType;
        a.value = originalA;
        type.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
      }
    });
    test("banner animation control pauses, resumes, and translates in every locale", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const selector = appDocument.querySelector("#language-select");
      const button = appDocument.querySelector("#hero-motion-toggle");
      const slider = appDocument.querySelector("#coord-ax");
      const originalLanguage = selector.value;
      const valueLabels = { en: "Current value:", pl: "Bieżąca wartość:", tr: "Geçerli değer:" };
      try {
        [["en", "Pause animation", "Play animation"], ["pl", "Wstrzymaj animację", "Odtwórz animację"], ["tr", "Animasyonu duraklat", "Animasyonu oynat"]]
          .forEach(([language, pauseText, playText]) => {
            selector.value = language;
            selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
            equal(button.querySelector("[data-i18n]").textContent, pauseText);
            if (!slider.getAttribute("aria-valuetext").startsWith(valueLabels[language])) {
              throw new Error(`slider value is not translated for ${language}`);
            }
            button.click();
            equal(button.getAttribute("aria-pressed"), "true");
            equal(button.querySelector("[data-i18n]").textContent, playText);
            button.click();
            equal(button.getAttribute("aria-pressed"), "false");
          });
      } finally {
        selector.value = originalLanguage;
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
      }
    });
    test("Polish interface and question bank render all required characters", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const selector = appDocument.querySelector("#language-select");
      const originalLanguage = selector.value;
      try {
        selector.value = "pl";
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        const polishQuestions = questions.map((question) => [
          question.prompt[2], question.explanation[2], ...question.options[2]
        ].join(" ")).join(" ");
        const content = `${appDocument.body.textContent} ${polishQuestions}`;
        for (const character of "ąćęłńóśźż") {
          if (!content.includes(character)) throw new Error(`missing Polish character ${character}`);
        }
        equal(appDocument.documentElement.lang, "pl");
      } finally {
        selector.value = originalLanguage;
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
      }
    });
    test("Polish quiz counts use correct question forms", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const languageSelect = appDocument.querySelector("#language-select");
      const topicSelect = appDocument.querySelector("#quiz-topic");
      const difficultySelect = appDocument.querySelector("#quiz-difficulty");
      const originalLanguage = languageSelect.value;
      const originalTopic = topicSelect.value;
      const originalDifficulty = difficultySelect.value;
      try {
        languageSelect.value = "pl";
        languageSelect.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        topicSelect.value = "coordinates";
        difficultySelect.value = "easy";
        difficultySelect.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        equal(appDocument.querySelector("#start-quiz span").textContent, "Rozpocznij quiz: 3 pytania");
        difficultySelect.value = "all";
        difficultySelect.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        equal(appDocument.querySelector("#start-quiz span").textContent, "Rozpocznij quiz: 10 pytań");
      } finally {
        languageSelect.value = originalLanguage;
        languageSelect.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        topicSelect.value = originalTopic;
        difficultySelect.value = originalDifficulty;
        topicSelect.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
      }
    });
    test("each language has four distinct choices and one valid answer index", () => {
      questions.forEach((question) => {
        equal(question.answer, Math.floor(question.answer));
        if (question.answer < 0 || question.answer >= 4) throw new Error(`${question.id} has an invalid answer index`);
        question.options.forEach((options) => {
          equal(options.length, 4);
          equal(new Set(options).size, 4);
        });
        equal(question.options.length, 3);
      });
    });
    test("mixed and topic-specific selection return all matching questions", () => {
      equal(api.selectQuestions({ topic: "all", difficulty: "all" }, identityRandom).length, 50);
      topics.forEach((topic) => equal(api.selectQuestions({ topic, difficulty: "all" }, identityRandom).length, 10));
    });
    test("difficulty filters return the expected mixed and topic counts", () => {
      equal(api.selectQuestions({ topic: "all", difficulty: "easy" }, identityRandom).length, 15);
      equal(api.selectQuestions({ topic: "all", difficulty: "medium" }, identityRandom).length, 20);
      equal(api.selectQuestions({ topic: "all", difficulty: "hard" }, identityRandom).length, 15);
      topics.forEach((topic) => Object.entries(difficulties).forEach(([difficulty, count]) => {
        equal(api.selectQuestions({ topic, difficulty }, identityRandom).length, count);
      }));
    });
    test("randomized question order contains every selected question once", () => {
      const selected = api.selectQuestions({ topic: "all", difficulty: "all" }, shuffleRandom);
      equal(new Set(selected.map((question) => question.id)).size, 50);
      if (selected.every((question, index) => question.id === questions[index].id)) {
        throw new Error("question order did not change");
      }
    });
    test("shuffled answers preserve the correct option in all three languages", () => {
      let anyChoiceOrderChanged = false;
      questions.forEach((question) => {
        const prepared = api.prepareQuestion(question, shuffleRandom);
        [0, 1, 2].forEach((language) => equal(
          prepared.options[language][prepared.answer],
          question.options[language][question.answer]
        ));
        if (prepared.options[0].some((option, index) => option !== question.options[0][index])) {
          anyChoiceOrderChanged = true;
        }
      });
      if (!anyChoiceOrderChanged) throw new Error("answer choices were not shuffled");
    });
    test("switching to Polish preserves the active question and answered feedback", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const appDocument = appWindow.document;
      const selector = appDocument.querySelector("#language-select");
      const originalLanguage = selector.value;
      try {
        appDocument.querySelector("#quiz-topic").value = "coordinates";
        appDocument.querySelector("#start-quiz").click();
        const progressBefore = appDocument.querySelector("#quiz-question-count").textContent.match(/\d+/g).join("/");
        appDocument.querySelector("#quiz-options button").click();
        const scoreBefore = appDocument.querySelector("#quiz-live-score").textContent.match(/\d+/)[0];
        const answeredBefore = !appDocument.querySelector("#quiz-feedback").hidden;
        selector.value = "pl";
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
        equal(appDocument.documentElement.lang, "pl");
        equal(appDocument.querySelector("#quiz-question-count").textContent.match(/\d+/g).join("/"), progressBefore);
        equal(appDocument.querySelector("#quiz-live-score").textContent.match(/\d+/)[0], scoreBefore);
        equal(!appDocument.querySelector("#quiz-feedback").hidden, answeredBefore);
        if (!questions.some((question) => question.topic === "coordinates" && question.prompt[2] === appDocument.querySelector("#quiz-question").textContent)) {
          throw new Error("the active question was not translated");
        }
        if (!appDocument.querySelector("#quiz-feedback").textContent.includes("Krok 1:")) {
          throw new Error("the answer explanation was not translated");
        }
      } finally {
        selector.value = originalLanguage;
        selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
      }
    });

    document.querySelector("#summary").textContent = `${passed} passed; ${failed} failed.`;
  }

  document.querySelector("#app-frame").addEventListener("load", check, { once: true });
})();
