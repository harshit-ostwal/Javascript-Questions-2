// Task - Async / Await

// Task - 12

async function task12(url) {
  const res = await fetch(url);
  const data = await res.json();
  console.log(data);
}

// Task - 13

async function task13() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  console.log(data);
}

// Task - 14

async function task14() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const data = await res.json();
  const users = data;

  console.log(users);
}

// Task - 15

async function task15() {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Done after 1 second.");
}

// Task - 16

async function task16() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();

  console.log(data);
  console.log("Finished Fetching Users");
}

task12();
task13();
task14();
task15();
task16();
