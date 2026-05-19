const p1 = new Promise((resolve) => {
  setTimeout(() => {
    console.log('Asynchronous operation 1...');
    resolve(1);
  }, 2000);
});

const p2 = new Promise((resolve) => {
  setTimeout(() => {
    console.log('Asynchronous operation 2...');
    resolve(2);
  }, 2000);
});

// the entire promise is considered rejected if
// one or more promises fail
Promise.race([p1, p2])
  .then(result => console.log(result))
  .catch(err => console.log('Error', err.message));