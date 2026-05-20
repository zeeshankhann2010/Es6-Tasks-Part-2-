function getWeather() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      
      let success = false;

      if (success) {
        resolve("Weather is sunny");
      } else {
        reject("Error: Weather data not found");
      }

    }, 1000);
  });
}

getWeather()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });