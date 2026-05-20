function apiCall(data) {
  return new Promise((resolve) => {
    let delay = Math.random() * 2000;

    setTimeout(() => {
      resolve(data);
    }, delay);
  });
}

async function getData() {
  try {
    let a = await apiCall("First");
    console.log(a);

    let b = await apiCall("Second");
    console.log(b);

    let c = await apiCall("Third");
    console.log(c);
  } catch (error) {
    console.log(error);
  }
}

getData();