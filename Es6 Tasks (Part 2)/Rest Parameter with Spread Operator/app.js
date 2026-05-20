function multiply(num, ...numbers) {
    return numbers.map(n => n * num)
}

console.log(multiply(2, 1, 2, 3))