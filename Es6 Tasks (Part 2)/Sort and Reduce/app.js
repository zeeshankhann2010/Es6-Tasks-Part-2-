const words = ["apple", "banana", "cherry", "date"];

function sortAndReduce(arr) {
  arr.sort();
  return arr.join("");
}

console.log(sortAndReduce(words));