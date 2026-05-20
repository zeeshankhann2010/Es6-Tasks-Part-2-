const temperatures = {
  morning: 20,
  afternoon: 30,
  evening: 25
};

let result = {};

Object.entries(temperatures).map(([key, value]) => {
  result[key] = value * 9/5 + 32;
});

console.log(result);