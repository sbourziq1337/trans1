const EffectTag = {
    PLACEMENT: 0,
    UPDATE: 1,
    DELETION: 2,
};
const AuthTag = {
    NONE: 0,
    GUEST: 1,
    LOGGED: 2,
};
const log = console.log;
const SVG_TAGS = new Set([
    "svg",
    "path",
    "circle",
    "rect",
    "line",
    "polyline",
    "polygon",
    "ellipse",
    "g",
    "text",
    "tspan",
    "defs",
    "clipPath",
    "mask",
    "linearGradient",
    "radialGradient",
    "stop",
    "use",
    "symbol",
]);
const SVG_CAMEL_CASE_ATTRS = new Set([
    "viewBox",
    "preserveAspectRatio",
    "gradientTransform",
    "gradientUnits",
    "clipPathUnits",
    "patternUnits",
    "patternContentUnits",
    "baseFrequency",
    "calcMode",
    "clipPath",
    "stdDeviation",
]);
export { EffectTag, AuthTag, log, SVG_CAMEL_CASE_ATTRS, SVG_TAGS, };
