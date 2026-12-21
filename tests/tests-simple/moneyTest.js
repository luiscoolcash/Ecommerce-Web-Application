import { formatCurrency } from "../../JavaScript/utils/money.js";

//testing function with different inputs
console.log("test suite: formatCurrency");

if (formatCurrency(2095) === "20.95") {
  console.log("converts cents into dollars -- passed");
} else {
  console.log("converts cents into dollars: failed");
}

if (formatCurrency(0) === "0.00") {
  console.log("works with 0 -- passed");
} else {
  console.log("works with 0 -- failed");
}

if (formatCurrency(2000.5) === "20.01") {
  console.log("rounds up to the nearest cent -- passed");
} else {
  console.log("rounds up to the nearest cent -- failed");
}
