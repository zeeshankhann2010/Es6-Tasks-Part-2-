let nestedArray = [1, [2, 3], 4]

let copyArray = [...nestedArray]

copyArray[1][0] = 99

console.log(nestedArray)
console.log(copyArray)