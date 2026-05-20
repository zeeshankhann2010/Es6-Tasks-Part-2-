function greet(name, greeting = "Hello") {
  console.log(`${greeting} ${name}`);
}

greet("Peter", "Hi");
greet("Peter");