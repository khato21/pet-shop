export const normalizeSearch = (value: string): string => {
  const normalizedValue = value.trim().toLowerCase();

  if (normalizedValue.endsWith("ies")) {
    return `${normalizedValue.slice(0, -3)}y`;
  }

  if (
    normalizedValue.endsWith("ses") ||
    normalizedValue.endsWith("xes") ||
    normalizedValue.endsWith("zes") ||
    normalizedValue.endsWith("ches") ||
    normalizedValue.endsWith("shes")
  ) {
    return normalizedValue.slice(0, -2);
  }

  if (normalizedValue.endsWith("s") && !normalizedValue.endsWith("ss")) {
    return normalizedValue.slice(0, -1);
  }

  return normalizedValue;
};
