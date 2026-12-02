/*let num = 1;
while (num < 10) {
  console.log(num);
  num++;
}
*/
let num = 1;
let sum = 0;
while (num <= 10) {
  sum = sum + num;
  //console.log("sum:" + sum + " num:" + num);
  num++;
}

let even = 0;
while (even <= 20) {
  console.log(even);
  if (even % 2 === 0) {
    console.log("even number: " + even);
  }
  even++;
}
