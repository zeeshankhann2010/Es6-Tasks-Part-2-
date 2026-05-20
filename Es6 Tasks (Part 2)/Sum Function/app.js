function sum(...num) {
    let total = 0

    for(let i of num) {
        total = total + i
    }

    return total
}

console.log(sum(1, 2))
console.log(sum(1, 2, 3))
console.log(sum(5, 5, 5, 5))