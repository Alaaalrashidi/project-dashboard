/** Turns ٠١٢ into 012, so people can type in either keyboard language. */
export function toLatinDigits(value: string) {
  return value.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}
