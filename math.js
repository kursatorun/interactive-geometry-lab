"use strict";

(() => {
  const isFiniteNumber = (value) => Number.isFinite(Number(value));
  const round = (value, places = 4) => {
    const scale = 10 ** places;
    return Math.round((value + Number.EPSILON) * scale) / scale;
  };

  function requireNumbers(...values) {
    if (!values.every(isFiniteNumber)) throw new TypeError("All coordinates and parameters must be finite numbers.");
    return values.map(Number);
  }

  function distance(a, b) {
    const [x1, y1, x2, y2] = requireNumbers(a.x, a.y, b.x, b.y);
    return Math.hypot(x2 - x1, y2 - y1);
  }

  function midpoint(a, b) {
    const [x1, y1, x2, y2] = requireNumbers(a.x, a.y, b.x, b.y);
    return { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  }

  function quadrant(point) {
    const [x, y] = requireNumbers(point.x, point.y);
    if (x === 0 && y === 0) return "origin";
    if (x === 0) return "y-axis";
    if (y === 0) return "x-axis";
    if (x > 0 && y > 0) return "I";
    if (x < 0 && y > 0) return "II";
    if (x < 0 && y < 0) return "III";
    return "IV";
  }

  function lineThroughPoints(a, b) {
    const [x1, y1, x2, y2] = requireNumbers(a.x, a.y, b.x, b.y);
    if (x1 === x2 && y1 === y2) return { type: "point", point: { x: x1, y: y1 } };
    if (x1 === x2) return { type: "vertical", x: x1 };
    const slope = (y2 - y1) / (x2 - x1);
    return { type: "slope", slope, intercept: y1 - slope * x1 };
  }

  function lineFromParameters({ slope, intercept, vertical, x }) {
    if (vertical) {
      const [xValue] = requireNumbers(x);
      return { type: "vertical", x: xValue };
    }
    const [m, b] = requireNumbers(slope, intercept);
    return { type: "slope", slope: m, intercept: b };
  }

  function lineRelation(first, second, epsilon = 1e-10) {
    if (first.type === "point" || second.type === "point") return { type: "undefined", intersection: null };
    const firstVertical = first.type === "vertical";
    const secondVertical = second.type === "vertical";
    if (firstVertical && secondVertical) {
      return Math.abs(first.x - second.x) <= epsilon
        ? { type: "coincident", intersection: null }
        : { type: "parallel", intersection: null };
    }
    if (firstVertical || secondVertical) {
      const vertical = firstVertical ? first : second;
      const other = firstVertical ? second : first;
      if (Math.abs(other.slope) <= epsilon) {
        return { type: "perpendicular", intersection: { x: vertical.x, y: other.intercept } };
      }
      return { type: "intersecting", intersection: { x: vertical.x, y: other.slope * vertical.x + other.intercept } };
    }
    const slopeDifference = first.slope - second.slope;
    if (Math.abs(slopeDifference) <= epsilon) {
      return Math.abs(first.intercept - second.intercept) <= epsilon
        ? { type: "coincident", intersection: null }
        : { type: "parallel", intersection: null };
    }
    const x = (second.intercept - first.intercept) / slopeDifference;
    const y = first.slope * x + first.intercept;
    if (Math.abs(first.slope * second.slope + 1) <= epsilon) {
      return { type: "perpendicular", intersection: { x, y } };
    }
    return { type: "intersecting", intersection: { x, y } };
  }

  function circleMetrics({ h, k, radius }) {
    const [centerX, centerY, r] = requireNumbers(h, k, radius);
    if (r < 0) throw new RangeError("Circle radius cannot be negative.");
    return {
      area: Math.PI * r ** 2,
      circumference: 2 * Math.PI * r,
      equationRight: r ** 2,
      radius: r,
      center: { x: centerX, y: centerY }
    };
  }

  function pointCirclePosition(point, circle, epsilon = 1e-9) {
    const d = distance(point, { x: circle.h, y: circle.k });
    const r = Number(circle.radius);
    if (!Number.isFinite(r) || r < 0) throw new RangeError("Circle radius must be a non-negative finite number.");
    if (Math.abs(d - r) <= epsilon) return { position: "on", distance: d };
    return { position: d < r ? "inside" : "outside", distance: d };
  }

  function conicEquation(type, { h, k, a, b }) {
    const [centerX, centerY, semiA, semiB] = requireNumbers(h, k, a, b);
    if (!["parabola", "ellipse", "hyperbola"].includes(type)) {
      throw new RangeError("Conic type must be a parabola, ellipse, or hyperbola.");
    }
    if ((type === "parabola" && semiA === 0) || (type !== "parabola" && (semiA <= 0 || semiB <= 0))) {
      throw new RangeError(type === "parabola" ? "Parabola coefficient cannot be zero." : "Conic semi-axis lengths must be positive.");
    }
    return { type, h: centerX, k: centerY, a: semiA, b: semiB };
  }

  function conicContainsPoint(type, parameters, point, epsilon = 1e-8) {
    const conic = conicEquation(type, parameters);
    const [x, y] = requireNumbers(point.x, point.y);
    if (type === "parabola") {
      return Math.abs(y - (conic.a * (x - conic.h) ** 2 + conic.k)) <= epsilon;
    }
    const xTerm = ((x - conic.h) / conic.a) ** 2;
    const yTerm = ((y - conic.k) / conic.b) ** 2;
    const value = type === "ellipse" ? xTerm + yTerm : xTerm - yTerm;
    return Math.abs(value - 1) <= epsilon;
  }

  function vectorOperations(a, b, epsilon = 1e-12) {
    const [ax, ay, bx, by] = requireNumbers(a.x, a.y, b.x, b.y);
    const magnitudeA = Math.hypot(ax, ay);
    const magnitudeB = Math.hypot(bx, by);
    const dot = ax * bx + ay * by;
    const angleRadians = magnitudeA <= epsilon || magnitudeB <= epsilon
      ? null
      : Math.acos(Math.max(-1, Math.min(1, dot / (magnitudeA * magnitudeB))));
    return {
      a: { x: ax, y: ay },
      b: { x: bx, y: by },
      magnitudeA,
      magnitudeB,
      sum: { x: ax + bx, y: ay + by },
      difference: { x: ax - bx, y: ay - by },
      dot,
      angleRadians,
      angleDegrees: angleRadians === null ? null : angleRadians * 180 / Math.PI
    };
  }

  window.GeometryMath = Object.freeze({
    round,
    distance,
    midpoint,
    quadrant,
    lineThroughPoints,
    lineFromParameters,
    lineRelation,
    circleMetrics,
    pointCirclePosition,
    conicEquation,
    conicContainsPoint,
    vectorOperations
  });
})();
