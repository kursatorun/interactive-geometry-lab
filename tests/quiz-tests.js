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
    test("question IDs and English prompts are unique", () => {
      equal(new Set(questions.map((question) => question.id)).size, 50);
      equal(new Set(questions.map((question) => question.prompt[0])).size, 50);
      equal(new Set(questions.map((question) => question.prompt[1])).size, 50);
    });
    test("each topic has ten questions", () => {
      topics.forEach((topic) => equal(questions.filter((question) => question.topic === topic).length, 10));
    });
    test("each topic has the requested difficulty distribution", () => {
      topics.forEach((topic) => Object.entries(difficulties).forEach(([difficulty, count]) => {
        equal(questions.filter((question) => question.topic === topic && question.difficulty === difficulty).length, count);
      }));
    });
    test("every item has bilingual prompts and step explanations", () => {
      questions.forEach((question) => {
        equal(question.prompt.length, 2);
        equal(question.explanation.length, 2);
        if (question.explanation.some((explanation) => explanation.trim().length < 20)) {
          throw new Error(`${question.id} is missing a useful explanation`);
        }
      });
    });
    test("language selection updates the document language", () => {
      const appWindow = readyEvent.currentTarget.contentWindow;
      const selector = appWindow.document.querySelector("#language-select");
      const originalLanguage = selector.value;
      try {
        ["tr", "en"].forEach((language) => {
          selector.value = language;
          selector.dispatchEvent(new appWindow.Event("change", { bubbles: true }));
          equal(appWindow.document.documentElement.lang, language);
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
    test("each language has four distinct choices and one valid answer index", () => {
      questions.forEach((question) => {
        equal(question.answer, Math.floor(question.answer));
        if (question.answer < 0 || question.answer >= 4) throw new Error(`${question.id} has an invalid answer index`);
        question.options.forEach((options) => {
          equal(options.length, 4);
          equal(new Set(options).size, 4);
        });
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
    test("shuffled answers preserve the correct option in both languages", () => {
      let anyChoiceOrderChanged = false;
      questions.forEach((question) => {
        const prepared = api.prepareQuestion(question, shuffleRandom);
        [0, 1].forEach((language) => equal(
          prepared.options[language][prepared.answer],
          question.options[language][question.answer]
        ));
        if (prepared.options[0].some((option, index) => option !== question.options[0][index])) {
          anyChoiceOrderChanged = true;
        }
      });
      if (!anyChoiceOrderChanged) throw new Error("answer choices were not shuffled");
    });

    document.querySelector("#summary").textContent = `${passed} passed; ${failed} failed.`;
  }

  document.querySelector("#app-frame").addEventListener("load", check, { once: true });
})();
