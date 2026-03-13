// Task - Fetch API

// Task - 1
function task1() {
  const res = fetch("https://jsonplaceholder.typicode.com/users");
  console.log(res);
}

// Task - 2
function task2() {
  fetch("https://jsonplaceholder.typicode.com/users").then((res) => {
    res.json();
  });
}

// Task - 3
function task3() {
  fetch("https://jsonplaceholder.typicode.com/users").then((res) => {
    console.log("Response Object: ", res);
  });
}

// Task - 4

function task4() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      console.log("Data Loaded: ", data);
    });
}

// Task - 5

function task5() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => console.log("Total No.of.Users Returned :", data.length));
}

// Task - 6

function task6() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => console.log("Users Data: ", data))
    .catch((err) => console.error(err));
}

task1();
task2();
task3();
task4();
task5();
task6();
