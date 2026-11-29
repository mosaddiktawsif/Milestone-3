const age = 12;

var price = 2000;

if (age <= 12) {
  console.log("You're dinner is free");
} else if (age >= 12 && age <= 60) {
  console.log(" please pay full for dinner");
} else {
  console.log("You are a senior citizen, you get a 50% discount on dinner");
  const discount = 30;
  {
    const payAmount = price * 0.3;
    console.log("senior citizen discount is:" + discount + "%");
  }
}
