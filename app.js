// manual approach (create package.json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

const _ = require("lodash");

const items = [1, [2, [3, [4]]]]; // An array of arrays
const newItems = _.flattenDeep(items); // flattenDeep put everything into one array

console.log(newItems);
