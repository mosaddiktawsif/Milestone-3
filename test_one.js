//* what is the const ?
const salary = 40000;
const isBCS = true;
const weight = 150; // weight in pounds

if ((salary > 30000 && isBCS == true) || weight > 200) {
  console.log("you can marry her");
} else if (salary > 25000) {
  console.log("Live without her");
} else {
  console.log("you can not marry her");
}

//* Multilevel condition*//
const price = 200;

if (price >= 500) {
  const discount = price * 0.1;
  const payAmount = price - discount;
  console.log(discount);
  console.log(payAmount);
} else if (price >= 200) {
  const discount = price * 0.05;
  const payAmount = price - discount;
  console.log(discount);
  console.log(payAmount);
} else {
  console.log("No discount available");
}
