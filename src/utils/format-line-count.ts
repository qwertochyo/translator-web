const pluralRules = new Intl.PluralRules("ru-RU");

const LINE_FORMS: Record<Intl.LDMLPluralRule, string> = {
  zero: "строк",
  one: "строка",
  two: "строки",
  few: "строки",
  many: "строк",
  other: "строки",
};

export const formatLineCount = (count: number) =>
  `${count} ${LINE_FORMS[pluralRules.select(count)]}`;
