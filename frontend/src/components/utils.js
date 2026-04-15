export function convert(sum, from, to, rates) {
  if (!sum || !rates[from] || !rates[to]) return "";

  return Math.trunc(((Number(sum) * rates[to]) / rates[from]) * 100) / 100;
}
