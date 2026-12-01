const ages = [12, 15, 20, 25, 30];
const numbers = [1, 2, 3, 4, 5];

console.log(numbers);

numbers.push(112);
console.log(numbers);
numbers.push(112, 323, 23, 0);
console.log(numbers);

const meat = ["chicken", "mutton", "fish", "pork"];
console.log(meat);
pop = meat.pop();
console.log(meat);

const out1 = meat.pop();
console.log(out1);
console.log(meat);
meat.shift();
console.log(meat);

meat.unshift("beef");
console.log(meat);

meat.push("prawn");
meat.push("crab");
console.log(meat);
