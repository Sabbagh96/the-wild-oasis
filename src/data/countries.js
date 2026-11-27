const countryCodes = [
  "AR", "AU", "BR", "CA", "CN", "CO", "DE", "EG", "ES", "FI", "FR",
  "GB", "IN", "JP", "KW", "MX", "NG", "PK", "PT", "SA", "SD", "US",
  "VN", "ZA",
];

const displayNames = new Intl.DisplayNames(["en"], { type: "region" });

function flagEmoji(code) {
  return [...code]
    .map((letter) => String.fromCodePoint(127397 + letter.charCodeAt()))
    .join("");
}

export const countries = countryCodes
  .map((code) => ({
    code,
    name: displayNames.of(code),
    emoji: flagEmoji(code),
    flagUrl: `https://flagcdn.com/${code.toLowerCase()}.svg`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
