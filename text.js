export function cleanText(value = "") {
  return String(value).replace(/\s+/g, " ").trim();
}