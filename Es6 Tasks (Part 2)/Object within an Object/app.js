let profile = {
    username: "Ali",
    details: {
        email: "ali@gmail.com",
        address: "Karachi"
    }
}

let { username, details: { email, address } } = profile

console.log(username)
console.log(email)
console.log(address)