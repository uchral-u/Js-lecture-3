//Das1
const color = ["red", "Green", "blue", "violet", "grey"];
console.log(color[3]);

//Das2
const animals = ["Lion", "tiger", "elephant", "giraffe"];
animals[1] = "panda";
console.log(animals);

//Das3
const books = ["1984", "Brave new world", "Fahrenheit 451"];
books.push("Secret", "Notebook");
console.log(books);

//Das4
const number = [10, 20, 30, 40, 50];
console.log(number.indexOf(30));

//Das5
const fruits1 = ["melon", "strawberry", "Orange"];
const fruits2 = ["lemon", "orange", "grape"];
const fruits3 = fruits1.concat(fruits2);

console.log(fruits3);

//Das6
const colors = ["red", "blu", "green", "yellow", "purple"];
const dd = colors.includes("grey");
console.log(dd);

// //Das7
const array1 = ["a", "b", "c"];
const array2 = ["a", "b", "c"];
if (array1.length === array2.length) {
  console.log("True");
} else {
  console.log("false");
}

//bot haih chuluu daavuu
// const items = ["haich", "chuluu", "daavuu"];
// const randomItems = items[Math.floor(Math.random() * items.length)];
// console.log("Computer: " + randomItems);

// let player1 = window.prompt("Player 1");
// console.log("Player 1: " + player1);

// if (player1 === "haich" && randomItems === "daavuu") {
//   console.log("Player 1 Win");
// } else if (player1 === randomItems) {
//   console.log("Tentsuu");
// } else if (player1 === "haich" && randomItems === "chuluu") {
//   console.log("Player 2 Win");
// } else if (player1 === "chuluu" && randomItems === "tsaas") {
//   console.log("Player 2 Win");
// } else if (player1 === "chuluu" && randomItems === "haich") {
//   console.log("Player 1 Win");
// } else if (player1 === randomItems) {
//   console.log("Player 1 Win");
// } else if (player1 === "daavuu" && randomItems === "haich") {
//   console.log("Player 2 Win");
// }

const people = [
  "hun1",
  "hun2",
  "hun3",
  "hun4",
  "hun5",
  "hun6",
  "hun7",
  "hun8",
  "hun9",
  "hun10",
];
const randomPeople = people[Math.floor(Math.random() * people.length)];
console.log("Computer: " + randomPeople);
const randomPeople1 = people[Math.floor(Math.random() * people.length)];
console.log("Computer: " + randomPeople1);

console.splice(randomPeople.indesOf);

if (randomPeople === randomPeople1) {
  randomPeople1.pop();
  console.log("Player 1 Win");
}

// people.splice(0, 2, "neg", "hoyr", "gurav")
const names = ["name1", "name2", " name3", "name4", "name5"];

const person1 = names[Math.floor(Math.random() * names.length)];

// console.log(names.indexOf(person1), person1)
names.splice(names.indexOf(person1), 1);
const person2 = names[Math.floor(Math.random() * names.length)];

console.log(person1, person2);
