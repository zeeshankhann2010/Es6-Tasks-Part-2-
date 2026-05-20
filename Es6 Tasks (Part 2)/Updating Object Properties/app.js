let user = {
  name: "Ali",
  age: 20,
  email: "ali@gmail.com"
};

let updatedUser = {
  ...user,
  email: "ali123@gmail.com",
  address: "Karachi"
};

console.log(updatedUser);