const marvel_Heros = ["Ironman","Antman","Thor","Hulk","CaptainAmerica"]
const dc_Heros = ["Batman","Flash","Superman","Aquaman"]

// marvel_Heros.push(dc_Heros)
// console.log(marvel_Heros);
// console.log(marvel_Heros[5][1]);

// let new_heros = marvel_Heros.concat(dc_Heros)
// console.log(new_heros);

// const all_new_heros = [...marvel_Heros,...dc_Heros]
// console.log(all_new_heros)

const numberArray = [1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_arr = numberArray.flat(Infinity)
console.log(real_arr)

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score1,score3))