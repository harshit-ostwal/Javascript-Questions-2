// Task - Promises (./then / .catch)

// Task - 7

function task7() {
  const promise = new Promise((resolve, reject) => {
    resolve("Hello");
  });

  promise.then((res) => {
    console.log(res);
  });
}

// Task - 8

function task8() {
  const promise = new Promise((resolve, reject) => {
    reject("Something went wrong");
  });

  promise.catch((err) => {
    console.error(err);
  });
}

// Task - 9
function task9() {
  const promise = new Promise((resolve, reject) => {
    resolve(5);
  });

  promise
    .then((first) => {
      console.log("First then:", first);
      return first * first;
    })
    .then((second) => {
      console.log("Second then:", second);
    });
}

// Task - 10

function task10() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("2 seconds later...");
    }, 2000);
  });

  promise.then((res) => {
    console.log(res);
  });
}

// Task - 11
function task11() {
  const promise = new Promise((resolve) => {
    resolve();
  });

  promise
    .then(() => {
      console.log("Step 1");
    })
    .then(() => {
      console.log("Step 2");
    });
}

task7();
task8();
task9();
task10();
task11();
