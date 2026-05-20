function fetchData() {
  return new Promise((resolve) => {
    resolve({
      name: "Ali",
      age: 20
    });
  });
}

fetchData().then((data) => {
  console.log(data);
});