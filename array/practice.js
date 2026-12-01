const place = ["Rajshahi, dhaka, Khulna"];

place.push("Rangamati");
//console.log(place);
place.push("KakonHat", "Chittagong");
console.log(place);

place.pop();
console.log(place);
//place.shift(indexOf("dhaka"));
//console.log(place);

const books = ["Math", "English", "Bangla", "Science"];
console.log(books);

console.log(books.includes("Math"));
if (books.includes("Javascript")) {
  console.log("No Js book in the list");
} else console.log("buy a js book");
