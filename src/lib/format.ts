export function getLatinDigitLocale(locale: "fr" | "ar") {
  return locale === "ar" ? "ar-TN-u-nu-latn" : "fr-TN";
}
