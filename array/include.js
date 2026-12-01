const meat = ["chicken", "mutton", "fish", "pork"];
console.log(meat.includes("beef"));
console.log(meat);

if (meat.includes("prawn")) {
  console.log("Prawn is in the list");
} else {
  console.log("Chingri mach nai");
}

console.log(meat.indexOf("fish"));

var nums = [];

var food = ["flower", "fruit", "vegetable", "meat", "fish"];
console.log(Array.isArray(food));

//console.log(concat(meat, food));
//console.log(meat.concat(food));
const newArray = meat.concat(food);

//console.log(newArray);

console.log(newArray.join("|"));
/*console.assert(
  newArray.join(" ") ===
    "chicken mutton fish pork flower fruit vegetable meat fish",
  "The joined string does not match the expected output.",
);*/
