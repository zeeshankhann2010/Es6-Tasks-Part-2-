function greet(name, callback) {
  callback("Hello " + name);
}

function printGreeting(msg) {
  console.log(msg);
}

greet("Ali", printGreeting);