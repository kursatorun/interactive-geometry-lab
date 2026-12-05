"use strict";

(() => {
  const M = window.GeometryMath;
  const results = document.querySelector("#results");
  let passed = 0;
  let failed = 0;

  function test(name, assertion) {
    const item = document.createElement("li");
    try {
      assertion();
      passed += 1;
      item.textContent = `PASS — ${name}`;
    } catch (error) {
      failed += 1;
      item.textContent = `FAIL — ${name}: ${error.message}`;
      item.style.color = "crimson";
    }
    results.append(item);
  }

  function equal(actual, expected) {
    if (actual !== expected) throw new Error(`expected ${expected}, received ${actual}`);
  }

  function near(actual, expected, tolerance = 1e-9) {
    if (Math.abs(actual - expected) > tolerance) throw new Error(`expected ${expected}, received ${actual}`);
  }

  function throws(callback, errorType) {
    let thrown = null;
    try { callback(); } catch (error) { thrown = error; }
    if (!(thrown instanceof errorType)) throw new Error(`expected ${errorType.name}`);
  }

  if (!M) {
    document.querySelector("#summary").textContent = "FAIL — the geometry math module did not load.";
    return;
  }

  test("3–4–5 distance", () => near(M.distance({ x: 0, y: 0 }, { x: 3, y: 4 }), 5));
  test("identical points have zero distance", () => equal(M.distance({ x: -2, y: 7 }, { x: -2, y: 7 }), 0));
  test("midpoint supports negative values", () => {
    const result = M.midpoint({ x: -2, y: 4 }, { x: 6, y: 0 });
    equal(result.x, 2); equal(result.y, 2);
  });
  test("origin and axis points are not assigned a quadrant", () => {
    equal(M.quadrant({ x: 0, y: 0 }), "origin");
    equal(M.quadrant({ x: 0, y: 2 }), "y-axis");
    equal(M.quadrant({ x: -2, y: 0 }), "x-axis");
  });
  test("quadrant signs", () => {
    equal(M.quadrant({ x: 1, y: 1 }), "I");
    equal(M.quadrant({ x: -1, y: 1 }), "II");
    equal(M.quadrant({ x: -1, y: -1 }), "III");
    equal(M.quadrant({ x: 1, y: -1 }), "IV");
  });
  test("slope between points", () => near(M.lineThroughPoints({ x: 1, y: 2 }, { x: 4, y: 8 }).slope, 2));
  test("vertical line has no finite slope", () => equal(M.lineThroughPoints({ x: 3, y: -1 }, { x: 3, y: 7 }).type, "vertical"));
  test("identical points do not define a unique line", () => equal(M.lineThroughPoints({ x: 2, y: 2 }, { x: 2, y: 2 }).type, "point"));
  test("parallel lines have no intersection", () => {
    const first = M.lineFromParameters({ slope: 2, intercept: 1 });
    const second = M.lineFromParameters({ slope: 2, intercept: -3 });
    equal(M.lineRelation(first, second).type, "parallel");
  });
  test("coincident vertical lines are recognized", () => {
    equal(M.lineRelation(M.lineFromParameters({ vertical: true, x: 2 }), M.lineFromParameters({ vertical: true, x: 2 })).type, "coincident");
  });
  test("perpendicular lines return their intersection", () => {
    const result = M.lineRelation(M.lineFromParameters({ slope: 2, intercept: 1 }), M.lineFromParameters({ slope: -0.5, intercept: 4 }));
    equal(result.type, "perpendicular");
    near(result.intersection.x, 1.2);
    near(result.intersection.y, 3.4);
  });
  test("vertical and horizontal lines are perpendicular", () => {
    const result = M.lineRelation(M.lineFromParameters({ vertical: true, x: 3 }), M.lineFromParameters({ slope: 0, intercept: 5 }));
    equal(result.type, "perpendicular");
    equal(result.intersection.x, 3); equal(result.intersection.y, 5);
  });
  test("circle area, circumference, and squared radius", () => {
    const result = M.circleMetrics({ h: 2, k: -1, radius: 3 });
    near(result.area, 9 * Math.PI); near(result.circumference, 6 * Math.PI); equal(result.equationRight, 9);
  });
  test("circle point inside, on, and outside", () => {
    const circle = { h: 0, k: 0, radius: 2 };
    equal(M.pointCirclePosition({ x: 1, y: 1 }, circle).position, "inside");
    equal(M.pointCirclePosition({ x: 2, y: 0 }, circle).position, "on");
    equal(M.pointCirclePosition({ x: 3, y: 0 }, circle).position, "outside");
  });
  test("zero-radius circle contains its center and nothing else", () => {
    equal(M.pointCirclePosition({ x: 0, y: 0 }, { h: 0, k: 0, radius: 0 }).position, "on");
    equal(M.pointCirclePosition({ x: 0, y: 1 }, { h: 0, k: 0, radius: 0 }).position, "outside");
  });
  test("negative circle radius is rejected", () => throws(() => M.circleMetrics({ h: 0, k: 0, radius: -1 }), RangeError));
  test("parabola equation allows downward opening", () => equal(M.conicEquation("parabola", { h: 1, k: 2, a: -1, b: 4 }).a, -1));
  test("ellipse boundary point", () => equal(M.conicContainsPoint("ellipse", { h: 0, k: 0, a: 3, b: 2 }, { x: 3, y: 0 }), true));
  test("hyperbola boundary point", () => equal(M.conicContainsPoint("hyperbola", { h: 0, k: 0, a: 3, b: 2 }, { x: 3, y: 0 }), true));
  test("invalid conic scale and type are rejected", () => {
    throws(() => M.conicEquation("ellipse", { h: 0, k: 0, a: 0, b: 1 }), RangeError);
    throws(() => M.conicEquation("unknown", { h: 0, k: 0, a: 1, b: 1 }), RangeError);
  });
  test("vector sum, difference, dot product, and magnitude", () => {
    const result = M.vectorOperations({ x: 3, y: 2 }, { x: 1, y: 4 });
    equal(result.sum.x, 4); equal(result.sum.y, 6);
    equal(result.difference.x, 2); equal(result.difference.y, -2);
    equal(result.dot, 11); near(result.magnitudeA, Math.sqrt(13));
  });
  test("perpendicular vectors have a 90 degree angle", () => {
    near(M.vectorOperations({ x: 1, y: 0 }, { x: 0, y: 1 }).angleDegrees, 90);
  });
  test("zero-length vector has undefined angle without division by zero", () => {
    const result = M.vectorOperations({ x: 0, y: 0 }, { x: 5, y: 2 });
    equal(result.angleRadians, null); equal(result.angleDegrees, null);
  });
  test("non-finite coordinates are rejected", () => throws(() => M.distance({ x: Infinity, y: 0 }, { x: 0, y: 0 }), TypeError));

  document.querySelector("#summary").textContent = `${passed} passed; ${failed} failed.`;
})();
