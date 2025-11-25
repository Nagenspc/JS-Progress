const score = 400
console.log(typeof score);
const new_score = new Number(100);
console.log(new_score);
console.log(new_score.toString());
console.log(new_score.toFixed(3));
const otherNumber = 123.89;
console.log(otherNumber.toPrecision(3));
const Hundreds = 1000000000
console.log(Hundreds.toLocaleString('en-In'));


//++++++++++++++++++++++++++++++Maths++++++++++++++++++++++++++++++++

console.log(Math);
console.log(Math.abs(-54));
console.log(Math.PI.toPrecision(4));
console.log(Math.pow(2,6));
console.log(Math.sqrt(40));
console.log(Math.random()); /// Prints a random Number betn 0 And 1
console.log((Math.random() * 10) + 1); // Prints Number Between 1 And 10
console.log(Math.floor((Math.random() * 10)) + 1); // Prints Number Between 1 And 10
const min = 10
const max = 50
console.log(Math.floor((Math.random() * (max - min + 1))) + min);








