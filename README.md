# date-format-validator

Validate dates using predefined formats such as `DD-MM-YYYY`, `MM/DD/YYYY`, `YYYY-MM-DD HH:mm:ss` and more.

## Usage

```js
const { validate } = require("date-format-validator");

console.log(validate("30-03-2030", "DD-MM-YYYY")); // true
console.log(validate("03/30/2030", "DD-MM-YYYY")); // false
```
