export const MAX_PRECISION = 8;

export const formatInteger = (value: number | string) => (
  new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 8,
  }).format(+value)
);

const keepNumberOnly = (text: string) => text.replace(/[^0-9]/g, "");
const addThousandDelimiters = (text: string) => text.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const truncateByMaxPrecision = (text: string, maxPrecision: number) => text.slice(0, maxPrecision);
const replaceLastCommaWithDot = (text: string) => text.replace(/,$/, ".");

const formatAbsPart = (text: string, maxPrecision: number) => {
  if (text.includes(".")) {
    let [integerPart, decimalPart] = text.split(".", 2);
    integerPart = addThousandDelimiters(keepNumberOnly(integerPart));
    if (maxPrecision === 0) return integerPart;
    decimalPart = truncateByMaxPrecision(keepNumberOnly(decimalPart), maxPrecision);

    return [integerPart, decimalPart].join(".");
  }

  return addThousandDelimiters(keepNumberOnly(text));
};

const formatText = (text: string, maxPrecision: number) => {
  if (!text) return "";

  const newText = replaceLastCommaWithDot(text);
  if (newText.startsWith("-")) {
    return `-${formatAbsPart(newText.slice(1), maxPrecision)}`;
  }

  return formatAbsPart(newText, maxPrecision);
};

const normalizeText = (text: string) => text.replace(/,/g, "");

const correctCursorPositionOnWeb = (event: any, currentValue: string, maxPrecision: number) => {
  const { target } = event;
  let caret = target.selectionStart;
  const textLengthChange = formatText(normalizeText(target.value), maxPrecision).length - currentValue.length;

  if (textLengthChange === 2) { // e.g. 123 (3 chars) => 1,234 (5 chars)
    caret += 1;
  }
  if (textLengthChange === -2) { // e.g. 1,234 (5 chars) => 123 (3 chars)
    caret -= 1;
  }

  requestAnimationFrame(() => {
    target.selectionStart = caret;
    target.selectionEnd = caret;
  });
};

export {
  formatText,
  normalizeText,
  correctCursorPositionOnWeb,
};
