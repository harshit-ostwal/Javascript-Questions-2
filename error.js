// Task - Error Handling

// Task - 17

function task17() {
  try {
    const data = {
      name: "John Doe",
      age: 30,
      email: "harshit@gmail.com",
    };
    const dataJSON = JSON.parse(data);

    console.log("Parsed JSON: ", dataJSON);
  } catch (error) {
    console.error("Error parsing JSON: ", error.message);
  }
}

// Task - 18
function task18() {
  throw new Error("Invalid input");
}

// Task - 19

function task19() {
  try {
    task18();
  } catch (error) {
    console.error("Caught an error: ", error.message);
  }
}

// Task - 20
function task20() {
  try {
    console.log("Executing task 20...");
  } catch (error) {
    console.error("An error occurred: ", error.message);
  } finally {
    console.log("This will always execute.");
  }
}

// Task - 21

async function task21() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log("Fetched data: ", data);
  } catch (error) {
    console.error("Error fetching data: ", error.message);
  }
}

task17();
task18();
task19();
task20();
task21();
