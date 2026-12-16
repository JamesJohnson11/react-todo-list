import DOMPurify from "dompurify";

export function sanitizeText(value) {
  if (typeof value !== "string") {
    throw new TypeError("Expected a string");
  }

  const sanitized = DOMPurify.sanitize(value, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM_FRAGMENT: true,
  });

  return sanitized.textContent ?? "";
}
