const regxArr = [
  "DD/MM/YYYY",
  "MM/DD/YYYY",
  "YYYY/MM/DD",
  "DD/MM/YY",
  "MM/DD/YY",
  "YY/MM/DD",

  "DD-MM-YYYY",
  "MM-DD-YYYY",
  "YYYY-MM-DD",
  "DD-MM-YY",
  "MM-DD-YY",
  "YY-MM-DD",

  "DD.MM.YYYY",
  "MM.DD.YYYY",
  "YYYY.MM.DD",
  "DD.MM.YY",
  "MM.DD.YY",
  "YY.MM.DD",

  "YYYYMMDD",
  "DDMMYYYY",
  "MMDDYYYY",

  "DD MMM YYYY",
  "DD MMMM YYYY",
  "MMM DD, YYYY",
  "MMMM DD, YYYY",
  "YYYY MMM DD",

  "YYYY-MM-DD HH:mm",
  "YYYY-MM-DD HH:mm:ss",
  "DD/MM/YYYY HH:mm",
  "DD/MM/YYYY HH:mm:ss",
  "DD-MM-YYYY HH:mm",
  "DD-MM-YYYY HH:mm:ss",

  "MM/DD/YYYY hh:mm A",
  "MM/DD/YYYY hh:mm:ss A",
  "DD/MM/YYYY hh:mm A",
  "DD/MM/YYYY hh:mm:ss A",
];

// month names
const shortMonths = "(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)";
const longMonths =
  "(January|February|March|April|May|June|July|August|September|October|November|December)";

// Converts a single format into a regex
function formatToRegex(format) {
  return (
    "^" +
    format
      .replace(/YYYY/g, "\\d{4}")
      .replace(/YY/g, "\\d{2}")
      .replace(/DD/g, "(0[1-9]|[12][0-9]|3[01])")
      .replace(/MM/g, "(0[1-9]|1[0-2])")
      .replace(/MMM/g, shortMonths)
      .replace(/MMMM/g, longMonths)
      .replace(/HH/g, "([01][0-9]|2[0-3])")
      .replace(/hh/g, "(0[1-9]|1[0-2])")
      .replace(/mm/g, "([0-5][0-9])")
      .replace(/ss/g, "([0-5][0-9])")
      .replace(/A/g, "(AM|PM)")
      .replace(/\//g, "\\/")
      .replace(/\./g, "\\.")
      .replace(/-/g, "\\-") +
    "$"
  );
}

// Builds regex map
const regexMap = regxArr.reduce((acc, fmt) => {
  acc[fmt] = new RegExp(formatToRegex(fmt));
  return acc;
}, {});

// MAIN VALIDATION FUNCTION
function validate(value, format) {
  if (!regexMap[format]) return false; // format not allowed
  return regexMap[format].test(value);
}

module.exports = { validate, regexMap, regxArr };
