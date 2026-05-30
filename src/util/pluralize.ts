export const pluralize = (word: string, count: number) => {
  const p = new Intl.PluralRules("en-US");
  const result = p.select(count);
  if (result === "one" || count < 0) {
    return word;
  }
  return `${word}s`;
};
