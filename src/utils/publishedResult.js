export const isPublishedResult = (value) =>
  /^\d{1,3}$/.test(String(value ?? "").trim());
