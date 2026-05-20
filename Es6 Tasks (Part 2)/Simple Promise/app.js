function delay() {
  return new Promise((done) => {
    setTimeout(() => {
      done();
    }, 2000);
  });
}

delay().then(() => {
  console.log("Hello, world!");
});